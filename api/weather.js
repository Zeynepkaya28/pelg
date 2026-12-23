// GET /api/weather?city=ankara → önümüzdeki 3 gecenin en düşük, 3 günün en yüksek sıcaklığı
// Kaynak: MET Norway (api.met.no, CC BY 4.0, anahtar gerekmez). Kuralları: tanımlayıcı User-Agent, önbellek, en fazla 4 ondalık.
// Yalnızca listedeki 81 il kabul edilir; ziyaretçinin konumu ya da IP adresi servise gitmez.
import { json, getJSON, sameOrigin, clientIp, makeLimiter } from "./_lib.js";
import { CITIES } from "./_cities.js";

const limited = makeLimiter(20);
const H = 3600e3, TR = 3 * H; // Türkiye yıl boyu UTC+3
const dayOf = (ms) => new Date(ms).toISOString().slice(0, 10);

/** Gece: 18.00–09.00 (başladığı günün tarihiyle anılır). Gündüz: 09.00–18.00. Saatler Türkiye saati. */
export function summarize(timeseries, now = Date.now()) {
  const nights = {}, days = {};
  const put = (o, k, v, f) => { if (Number.isFinite(v)) o[k] = k in o ? f(o[k], v) : v; };
  const ts = (Array.isArray(timeseries) ? timeseries : []).map((x) => ({ t: Date.parse(x?.time), d: x?.data })).filter((x) => Number.isFinite(x.t));
  ts.forEach((x, i) => {
    const tr = x.t + TR, hour = new Date(tr).getUTCHours(), day = hour >= 9 && hour < 18;
    const night = dayOf(tr - 9 * H), temp = x.d?.instant?.details?.air_temperature;
    if (day) put(days, dayOf(tr), temp, Math.max); else put(nights, night, temp, Math.min);
    // saatlik veri bitince 6 saatlik dilimlerin en düşük/en yüksek değeri kullanılır
    if (ts[i + 1] && ts[i + 1].t - x.t > H) {
      const n = x.d?.next_6_hours?.details;
      if (day) put(days, dayOf(tr), n?.air_temperature_max, Math.max); else put(nights, night, n?.air_temperature_min, Math.min);
    }
  });
  const today = dayOf(now + TR), tonight = dayOf(now + TR - 7 * H); // 07.00'den sonra "bu gece" bugünün gecesidir
  const list = (o, from, k) => Object.keys(o).filter((d) => d >= from).sort().slice(0, 3).map((d) => ({ d, [k]: Math.round(o[d]) }));
  return { nights: list(nights, tonight, "min"), days: list(days, today, "max") };
}

export async function GET(request) {
  if (!sameOrigin(request)) return json({ error: "forbidden" }, 403);
  const city = new URL(request.url).searchParams.get("city") || "";
  if (!Object.hasOwn(CITIES, city)) return json({ error: "Geçersiz şehir" }, 400);
  if (limited(clientIp(request))) return json({ error: "rate_limited" }, 429);
  const [lat, lon] = CITIES[city];
  const r = await getJSON(`https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${lat}&lon=${lon}`, { ms: 8000 });
  const out = summarize(r?.properties?.timeseries);
  if (!out.nights.length) return json({ error: "unavailable" }, 502);
  return json({ city, ...out }, 200, "public, s-maxage=3600, stale-while-revalidate=1800");
}
