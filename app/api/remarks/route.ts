import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const remarks = await prisma.remark.findMany({ include: { student: true } });
  return NextResponse.json(remarks);
}

export async function POST(request: NextRequest) {
  const data = await request.json();
  const remark = await prisma.remark.create({
    data: {
      studentId: data.studentId,
      note: data.note,
      author: data.author,
    },
  });
  return NextResponse.json(remark, { status: 201 });
}
