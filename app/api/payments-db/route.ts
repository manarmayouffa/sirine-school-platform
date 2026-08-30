import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const payments = await prisma.payment.findMany({
    orderBy: { createdAt: 'desc' },
    take: 10,
    select: {
      id: true,
      student: {
        select: {
          name: true,
        },
      },
      amount: true,
      status: true,
      method: true,
    },
  });

  return NextResponse.json(payments.map((payment: typeof payments[number]) => ({
    id: payment.id,
    student: payment.student?.name ?? 'Unknown',
    amount: payment.amount,
    status: payment.status,
    method: payment.method,
  })));
}
