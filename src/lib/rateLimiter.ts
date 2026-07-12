import { NextRequest } from "next/server";

/**
 * Simple in-memory rate limiter — fine for a single Node server instance
 * (e.g. self-hosted on Fly.io/Railway/a VPS). NOT sufficient once you run
 * multiple serverless instances/regions (e.g. on Vercel), where in-memory
 * state isn't shared. Swap this for @upstash/ratelimit + Upstash Redis
 * before scaling horizontally — see Milestone 1 notes in the roadmap.
 */
const requestCounts = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(
  req: NextRequest,
  limit: number,
  windowMs: number
): { ok: true } | { ok: false; retryAfterSeconds: number } {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const key = `${ip}`;
  const data = requestCounts.get(key);

  if (!data || now > data.resetTime) {
    requestCounts.set(key, { count: 1, resetTime: now + windowMs });
    return { ok: true };
  }

  if (data.count >= limit) {
    return { ok: false, retryAfterSeconds: Math.ceil((data.resetTime - now) / 1000) };
  }

  data.count += 1;
  return { ok: true };
}
