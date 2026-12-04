import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  const ip = request.ip || 'unknown';
  
  if (!checkRateLimit(ip, 5, 60000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }
  
  return NextResponse.json({ success: true });
}
