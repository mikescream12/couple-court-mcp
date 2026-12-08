// Best-effort in-memory limiter (per serverless instance). Per IP: 10/min and 100/day. Global soft cap per instance per day.
type Bucket = { min: number[]; day: number[] };
const buckets = new Map<string, Bucket>();
let globalDay: number[] = [];
const MIN = 60_000, DAY = 86_400_000;
export const LIMITS_RL = { perMinute: 10, perDay: 100, globalPerDay: 1500 };

export function checkRate(ip: string): { ok: true } | { ok: false; retryAfterSec: number; reason: string } {
  const now = Date.now();
  globalDay = globalDay.filter((t) => now - t < DAY);
  if (globalDay.length >= LIMITS_RL.globalPerDay) return { ok: false, retryAfterSec: 3600, reason: "The court has hit its daily docket limit. Please try again later." };
  const b = buckets.get(ip) ?? { min: [], day: [] };
  b.min = b.min.filter((t) => now - t < MIN);
  b.day = b.day.filter((t) => now - t < DAY);
  if (b.min.length >= LIMITS_RL.perMinute) { buckets.set(ip, b); return { ok: false, retryAfterSec: Math.ceil((b.min[0] + MIN - now) / 1000), reason: "Too many verdict requests this minute. Court is in recess for a moment." }; }
  if (b.day.length >= LIMITS_RL.perDay) { buckets.set(ip, b); return { ok: false, retryAfterSec: Math.ceil((b.day[0] + DAY - now) / 1000), reason: "Daily verdict limit reached for this connection. Come back tomorrow." }; }
  b.min.push(now); b.day.push(now); globalDay.push(now);
  buckets.set(ip, b);
  if (buckets.size > 5000) for (const [k, v] of buckets) if (!v.day.some((t) => now - t < DAY)) buckets.delete(k);
  return { ok: true };
}
