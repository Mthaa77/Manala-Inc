/**
 * Simple in-memory rate limiter — per-IP sliding window.
 * For production multi-instance deployments, replace with Redis/Upstash.
 */
const windows = new Map<string, number[]>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

export function rateLimit(ip: string, max = MAX_REQUESTS, windowMs = WINDOW_MS): boolean {
  const now = Date.now();
  const cutoff = now - windowMs;
  let timestamps = windows.get(ip) || [];
  timestamps = timestamps.filter((t) => t > cutoff);
  if (timestamps.length >= max) {
    windows.set(ip, timestamps);
    return false; // rate limited
  }
  timestamps.push(now);
  windows.set(ip, timestamps);
  return true; // allowed
}

// Periodic GC — purge stale entries every 5 minutes
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    const cutoff = now - WINDOW_MS * 2;
    for (const [ip, timestamps] of windows.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        windows.delete(ip);
      } else {
        windows.set(ip, fresh);
      }
    }
  }, 5 * 60 * 1000).unref?.();
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}
