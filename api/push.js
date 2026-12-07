// /api/push — sulama hatırlatması aboneliği
//   GET    -> { key }  bildirim için VAPID açık anahtarı
//   POST   { endpoint, keys:{p256dh,auth}, plants:[{n,d,e}] }  abonelik kaydet / takvimi güncelle (boş liste = sil)
//   DELETE { endpoint }  aboneliği sil
// Tarayıcıdan veritabanına doğrudan yazılmaz: sunucu jetonu yalnızca burada, Vercel ortam değişkeninde.
import { json, sameOrigin, clientIp, makeLimiter, TR_NAME_RE, PUSH_EP_RE, PUSH_P256_RE, PUSH_AUTH_RE, pushRpc } from "./_lib.js";

const limited = makeLimiter(20);
const DAY_RE = /^20\d{2}-[01]\d-[0-3]\d$/;
const EVERY = new Set([2, 3, 4, 5, 7, 10, 14, 21]);

export function GET() {
  const key = process.env.VAPID_PUBLIC_KEY;
  if (!key) return json({ error: "push_disabled" }, 503);
  return json({ key }, 200, "public, max-age=300, s-maxage=3600");
}

async function body(request) {
  if (!(request.headers.get("content-type") || "").startsWith("application/json")) return null;
  const raw = await request.text();
  if (raw.length > 20000) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

/** Doğrulanmış bitki listesi ya da null. */
export function cleanPlants(list) {
  if (!Array.isArray(list) || list.length > 60) return null;
  const out = [];
  for (const p of list) {
    const n = typeof p?.n === "string" ? p.n.trim() : "", d = p?.d, e = Number(p?.e);
    if (!TR_NAME_RE.test(n) || typeof d !== "string" || !DAY_RE.test(d) || !EVERY.has(e)) return null;
    if (Number.isNaN(Date.parse(d + "T00:00:00Z"))) return null;
    out.push({ n, d, e });
  }
  return out;
}

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (limited(clientIp(request))) return json({ error: "rate_limited" }, 429);
  const b = await body(request);
  const ep = b?.endpoint, p256dh = b?.keys?.p256dh, auth = b?.keys?.auth, plants = cleanPlants(b?.plants);
  if (typeof ep !== "string" || ep.length > 1000 || !PUSH_EP_RE.test(ep) || !PUSH_P256_RE.test(p256dh || "") || !PUSH_AUTH_RE.test(auth || "") || !plants)
    return json({ error: "Geçersiz abonelik" }, 400);
  const r = await pushRpc("push_save", { ep, k_p256dh: p256dh, k_auth: auth, plants });
  if (!r.ok) return json({ error: r.status === 503 ? "push_disabled" : "Kaydedilemedi" }, r.status === 503 ? 503 : 502);
  return json({ ok: true, state: r.data });
}

export async function DELETE(request) {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (limited(clientIp(request))) return json({ error: "rate_limited" }, 429);
  const b = await body(request);
  const ep = b?.endpoint;
  if (typeof ep !== "string" || ep.length > 1000 || !PUSH_EP_RE.test(ep)) return json({ error: "Geçersiz abonelik" }, 400);
  const r = await pushRpc("push_remove", { ep });
  return r.ok ? json({ ok: true }) : json({ error: "Silinemedi" }, 502);
}
