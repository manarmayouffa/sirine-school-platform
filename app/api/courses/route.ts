import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const courses = await prisma.course.findMany({ include: { teacher: true } });
  return NextResponse.json(courses);
}

export async function POST(request: NextRequest) {
  const data = await request.json();
  const course = await prisma.course.create({
    data: {
      title: data.title,
      type: data.type,
      teacherId: data.teacherId,
    },
  });
  return NextResponse.json(course, { status: 201 });
}
