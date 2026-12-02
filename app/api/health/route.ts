import { NextResponse } from 'next/server';
import { getPrisma } from '@/lib/db/prisma';

export async function GET() {
  try {
    await getPrisma().$queryRaw`SELECT 1`;
    return NextResponse.json({ status: 'ok', db: 'connected' });
  } catch (error) {
    console.error('[health] DB check failed:', error);
    return NextResponse.json({ status: 'error', db: 'disconnected' }, { status: 503 });
  }
}
