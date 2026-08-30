import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const courses = await prisma.course.findMany({
    orderBy: { id: 'asc' },
    select: {
      id: true,
      title: true,
      type: true,
      teacher: {
        select: {
          name: true,
        },
      },
    },
  });

  return NextResponse.json(courses.map((course: typeof courses[number]) => ({
    id: course.id,
    title: course.title,
    type: course.type,
    teacher: course.teacher?.name ?? 'Non assigné',
  })));
}
