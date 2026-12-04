const rateLimit = new Map<string, number[]>();

export function checkRateLimit(ip: string, limit = 10, windowMs = 60000): boolean {
  const now = Date.now();
  const timestamps = rateLimit.get(ip) || [];
  const filtered = timestamps.filter(t => now - t < windowMs);
  
  if (filtered.length >= limit) {
    return false; 
  }
  
  filtered.push(now);
  rateLimit.set(ip, filtered);
  return true; 
}