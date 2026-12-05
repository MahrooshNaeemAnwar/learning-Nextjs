import { NextRequest, NextResponse } from 'next/server';
import { validateFile } from './upload';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get('file') as File;

  const validation = validateFile(file);
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
