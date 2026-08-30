import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const remarks = await prisma.remark.findMany({
    orderBy: { id: 'asc' },
    select: {
      id: true,
      student: {
        select: {
          name: true,
        },
      },
      note: true,
      author: true,
    },
  });

  return NextResponse.json(remarks.map((remark: typeof remarks[number]) => ({
    id: remark.id,
    student: remark.student?.name ?? 'Unknown',
    note: remark.note,
    author: remark.author,
  })));
}
