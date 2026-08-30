import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const assistants = await prisma.assistant.findMany({
    orderBy: { id: 'asc' },
    select: {
      id: true,
      name: true,
      role: true,
    },
  });

  return NextResponse.json(assistants);
}
