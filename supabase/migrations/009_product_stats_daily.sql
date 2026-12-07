-- Sera Defteri — 009: çiçekçi paneli için günlük istatistik (son 60 gün, İstanbul günü)
-- Görünüm okuyanın yetkisiyle çalışır: product_events RLS'i geçerli, çiçekçi yalnızca kendi ürünlerini görür.
create index if not exists product_events_product_time_idx on public.product_events(product_id, created_at);

create view public.product_stats_daily with (security_invoker = true) as
  select product_id,
         (created_at at time zone 'Europe/Istanbul')::date as day,
         count(*) filter (where kind = 'view')::int as views,
         count(*) filter (where kind = 'wa')::int as wa_clicks
  from public.product_events
  where created_at > now() - interval '60 days'
  group by product_id, (created_at at time zone 'Europe/Istanbul')::date;
revoke all on public.product_stats_daily from anon;
grant select on public.product_stats_daily to authenticated;
