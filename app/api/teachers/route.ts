import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const teachers = await prisma.teacher.findMany({
    orderBy: { id: 'asc' },
    select: {
      id: true,
      name: true,
      subject: true,
      status: true,
    },
  });

  return NextResponse.json(teachers);
}
