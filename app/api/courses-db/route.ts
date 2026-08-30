import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

const courseSelect = {
  id: true,
  title: true,
  type: true,
  teacher: {
    select: {
      name: true,
    },
  },
} satisfies Prisma.CourseSelect;

type CourseWithTeacher = Prisma.CourseGetPayload<{ select: typeof courseSelect }>;

export async function GET() {
  const courses = await prisma.course.findMany({
    orderBy: { id: 'asc' },
    select: courseSelect,
  });

  return NextResponse.json(courses.map((course: CourseWithTeacher) => ({
    id: course.id,
    title: course.title,
    type: course.type,
    teacher: course.teacher?.name ?? 'Non assigné',
  })));
}
