import { NextResponse } from 'next/server';
import { attendances } from '@/lib/data';

export async function GET() {
  return NextResponse.json(attendances);
}
