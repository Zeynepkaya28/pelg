// /api/cron-push — Vercel Cron her sabah (09:00 İstanbul) çağırır: bugün sulanacak bitkisi olanlara bildirim gönderir.
// Yalnızca Vercel'in CRON_SECRET ile imzaladığı istek kabul edilir.
import { timingSafeEqual } from "node:crypto";
import webpush from "web-push";
import { json, pushRpc, PUSH_EP_RE } from "./_lib.js";

export const maxDuration = 60;

function authorized(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || secret.length < 16) return false;
  const a = Buffer.from(request.headers.get("authorization") || ""), b = Buffer.from(`Bearer ${secret}`);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Bildirim metni: en fazla 3 bitki adı, gerisi "ve N bitki daha". */
export function reminderText(names) {
  const list = [...new Set(names)].sort((a, b) => a.localeCompare(b, "tr"));
  const shown = list.slice(0, 3).join(", "), more = list.length - 3;
  return {
    title: list.length === 1 ? `${list[0]} su istiyor` : `${list.length} bitkin su istiyor`,
    body: more > 0 ? `${shown} ve ${more} bitki daha bugün sulanmalı.` : `Bugün sulanacak: ${shown}.`,
  };
}

export async function GET(request) {
  if (!authorized(request)) return json({ error: "forbidden" }, 401);
  const { VAPID_PUBLIC_KEY: pub, VAPID_PRIVATE_KEY: priv } = process.env;
  if (!pub || !priv) return json({ error: "push_disabled" }, 503);
  webpush.setVapidDetails(process.env.VAPID_SUBJECT || "https://sera-defteri.vercel.app", pub, priv);

  const due = await pushRpc("push_due", {});
  if (!due.ok || !Array.isArray(due.data)) return json({ error: "db" }, 502);

  let sent = 0, failed = 0; const gone = [];
  const rows = due.data.filter((r) => PUSH_EP_RE.test(r.ep || ""));
  for (let i = 0; i < rows.length; i += 25) { // aynı anda en fazla 25 istek
    await Promise.all(rows.slice(i, i + 25).map(async (r) => {
      const payload = JSON.stringify({ ...reminderText(r.names || []), tag: "sulama", url: "/#bitkilerim" });
      try {
        await webpush.sendNotification({ endpoint: r.ep, keys: { p256dh: r.k_p256dh, auth: r.k_auth } }, payload,
          { TTL: 12 * 3600, urgency: "normal", timeout: 10000 });
        sent++;
      } catch (e) {
        if (e?.statusCode === 404 || e?.statusCode === 410) gone.push(r.ep); else { failed++; console.warn("push fail", e?.statusCode || e?.name); }
      }
    }));
  }
  if (gone.length) await pushRpc("push_drop", { eps: gone });
  console.log("cron-push", { due: rows.length, sent, failed, gone: gone.length });
  return json({ due: rows.length, sent, failed, gone: gone.length });
}
