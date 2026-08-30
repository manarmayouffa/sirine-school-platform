import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const staff = await prisma.staffMember.findMany({
    orderBy: { id: 'asc' },
    select: {
      id: true,
      name: true,
      position: true,
    },
  });

  return NextResponse.json(staff);
}
