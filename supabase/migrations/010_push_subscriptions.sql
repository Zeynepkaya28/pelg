-- Sera Defteri — 010: sulama hatırlatması için Web Push abonelikleri
-- Bitkilerim listesi tarayıcıda durur; site kapalıyken bildirim gidebilmesi için yalnızca şu kadarı sunucuya yazılır:
--   tarayıcının bildirim adresi (endpoint) + şifreleme anahtarları + bitki adı / sonraki sulama günü / kaç günde bir.
-- Ad, e-posta, IP ya da hesap bilgisi tutulmaz.
--
-- Tablolar API'ye açık olmayan ayrı bir şemada durur; anon/authenticated doğrudan erişemez.
-- Dışarıya yalnızca dört fonksiyon açıktır ve dördü de sunucu jetonu ister (PUSH_DB_TOKEN, yalnızca Vercel ortam değişkeni).
-- Veritabanında jetonun kendisi değil, SHA-256 özeti saklanır; özet bu dosyaya değil, ayrı bir komutla yazılır.

create schema if not exists sera_private;
revoke all on schema sera_private from public, anon, authenticated;

create table if not exists sera_private.push_secret (
  id int primary key default 1 check (id = 1),
  token_sha256 bytea not null check (length(token_sha256) = 32)
);

create table if not exists sera_private.push_subs (
  endpoint   text primary key check (
    length(endpoint) <= 1000 and
    endpoint ~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com|web\.push\.apple\.com)/[A-Za-z0-9_:%/.~=+-]+$'),
  p256dh     text not null check (p256dh ~ '^[A-Za-z0-9_-]{80,100}={0,2}$'),
  auth       text not null check (auth ~ '^[A-Za-z0-9_-]{16,32}={0,2}$'),
  plants     jsonb not null check (jsonb_typeof(plants) = 'array' and jsonb_array_length(plants) between 1 and 60),
  last_sent  date,
  updated_at timestamptz not null default now()
);
alter table sera_private.push_secret enable row level security;
alter table sera_private.push_subs enable row level security;
revoke all on all tables in schema sera_private from public, anon, authenticated;

create or replace function sera_private.push_ok(tok text) returns boolean
language sql stable security definer set search_path = '' as $$
  select tok is not null and length(tok) between 32 and 200
     and exists (select 1 from sera_private.push_secret s where s.token_sha256 = sha256(convert_to(tok, 'UTF8')));
$$;

-- plants: [{"n":"Paşa Kılıcı","d":"2026-12-09","e":7}, ...]  (n: katalog adı, d: sonraki sulama günü, e: kaç günde bir)
create or replace function sera_private.push_plants_ok(p jsonb) returns boolean
language sql immutable set search_path = '' as $$
  select jsonb_typeof(p) = 'array' and jsonb_array_length(p) between 0 and 60
     and not exists (
       select 1 from jsonb_array_elements(p) x
       where jsonb_typeof(x) <> 'object'
          or (select count(*) from jsonb_object_keys(x)) <> 3
          or coalesce(x->>'n', '') !~ '^[A-Za-zÇĞİÖŞÜçğıöşüâîû .''()-]{2,60}$'
          or coalesce(x->>'d', '') !~ '^20[0-9]{2}-[01][0-9]-[0-3][0-9]$'
          or coalesce(x->>'e', '') !~ '^(2|3|4|5|7|10|14|21)$');
$$;

-- Abonelik kaydet / güncelle. Liste boşsa abonelik silinir (hatırlatılacak bitki yok).
create or replace function public.push_save(tok text, ep text, k_p256dh text, k_auth text, plants jsonb) returns text
language plpgsql security definer set search_path = '' as $$
begin
  if not sera_private.push_ok(tok) then raise exception 'forbidden' using errcode = '42501'; end if;
  if not sera_private.push_plants_ok(plants) then raise exception 'bad plants' using errcode = '22023'; end if;
  perform (x->>'d')::date from jsonb_array_elements(plants) x; -- geçersiz tarih (2026-02-31) burada düşer
  if jsonb_array_length(plants) = 0 then
    delete from sera_private.push_subs where endpoint = ep;
    return 'deleted';
  end if;
  -- 180 gündür güncellenmeyen abonelikler (site hiç açılmamış) silinir
  delete from sera_private.push_subs where updated_at < now() - interval '180 days';
  if (select count(*) from sera_private.push_subs) >= 20000
     and not exists (select 1 from sera_private.push_subs where endpoint = ep) then
    raise exception 'full' using errcode = '54000';
  end if;
  insert into sera_private.push_subs as s (endpoint, p256dh, auth, plants, updated_at)
  values (ep, k_p256dh, k_auth, plants, now())
  on conflict (endpoint) do update set p256dh = excluded.p256dh, auth = excluded.auth, plants = excluded.plants, updated_at = now();
  return 'saved';
end $$;

create or replace function public.push_remove(tok text, ep text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not sera_private.push_ok(tok) then raise exception 'forbidden' using errcode = '42501'; end if;
  delete from sera_private.push_subs where endpoint = ep;
end $$;

-- Günlük görev: bugün (İstanbul) sulanacak bitkisi olan abonelikleri döndürür, aynı gün ikinci kez döndürmez,
-- vadesi gelen bitkilerin bir sonraki gününü ileri alır (kullanıcı siteyi açmasa da hatırlatma düzenli sürer).
create or replace function public.push_due(tok text)
returns table (ep text, k_p256dh text, k_auth text, names text[])
language plpgsql security definer set search_path = '' as $$
declare today date := (now() at time zone 'Europe/Istanbul')::date;
begin
  if not sera_private.push_ok(tok) then raise exception 'forbidden' using errcode = '42501'; end if;
  return query
  with due as (
    select s.endpoint, array_agg(distinct x->>'n') as nm
    from sera_private.push_subs s, jsonb_array_elements(s.plants) x
    where (s.last_sent is null or s.last_sent < today) and (x->>'d')::date <= today
    group by s.endpoint
  ), upd as (
    update sera_private.push_subs s
       set last_sent = today,
           plants = (select jsonb_agg(case when (x->>'d')::date <= today
                       then jsonb_set(x, '{d}', to_jsonb(((x->>'d')::date + (x->>'e')::int * ((today - (x->>'d')::date) / (x->>'e')::int + 1))::text))
                       else x end)
                     from jsonb_array_elements(s.plants) x)
      from due where due.endpoint = s.endpoint
    returning s.endpoint, s.p256dh, s.auth
  )
  select upd.endpoint, upd.p256dh, upd.auth, due.nm from upd join due on due.endpoint = upd.endpoint;
end $$;

-- Bildirim servisi "bu adres artık yok" (404/410) dediğinde abonelikleri sil
create or replace function public.push_drop(tok text, eps text[]) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not sera_private.push_ok(tok) then raise exception 'forbidden' using errcode = '42501'; end if;
  delete from sera_private.push_subs where endpoint = any(eps[1:500]);
end $$;

revoke all on function sera_private.push_ok(text), sera_private.push_plants_ok(jsonb) from public, anon, authenticated;
revoke all on function public.push_save(text, text, text, text, jsonb), public.push_remove(text, text),
                       public.push_due(text), public.push_drop(text, text[]) from public, anon, authenticated;
-- Vercel fonksiyonları yayımlanabilir anahtarla (anon rolü) çağırır; asıl yetki jetondur.
grant execute on function public.push_save(text, text, text, text, jsonb), public.push_remove(text, text),
                          public.push_due(text), public.push_drop(text, text[]) to anon;
