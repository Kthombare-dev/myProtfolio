/**
 * Counts in memory, so each server instance has its own count. This is only a
 * second layer: the real limit is the Vercel Firewall rule described in the README.
 */
export function createLimiter(limit: number, windowMs: number) {
  const visits = new Map<string, number[]>();

  return (key: string) => {
    const now = Date.now();
    for (const [visitor, times] of visits) {
      const recent = times.filter((time) => now - time < windowMs);
      if (recent.length > 0) visits.set(visitor, recent);
      else visits.delete(visitor);
    }
    const recent = visits.get(key) ?? [];
    if (recent.length >= limit) return false;
    visits.set(key, [...recent, now]);
    return true;
  };
}
