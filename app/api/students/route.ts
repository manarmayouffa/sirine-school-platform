import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const students = await prisma.student.findMany({
    orderBy: { id: 'asc' },
    select: {
      id: true,
      name: true,
      grade: true,
      progress: true,
    },
  });

  return NextResponse.json(students);
}
