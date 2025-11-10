/**
 * Server-side device fingerprinting utilities
 * For use in API routes and server components
 */

/**
 * Get client IP address from request headers
 * Works with Vercel and other platforms that set these headers
 */
export function getClientIp(req: Request): string {
  // Check various headers that proxies/load balancers might set
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  const realIp = req.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }

  // Fallback (won't work in production behind proxy)
  return "unknown";
}

