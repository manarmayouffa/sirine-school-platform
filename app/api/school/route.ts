import { NextResponse } from 'next/server';
import { adminStats, assistants, classes, payments, progressHistory, remarks, siteInfo, staff, students, teachers } from '@/lib/data';

export async function GET() {
  return NextResponse.json({
    siteInfo,
    adminStats,
    teachers,
    assistants,
    staff,
    students,
    attendances: [
      { date: '2026-06-30', present: 22, absent: 3 },
      { date: '2026-07-01', present: 24, absent: 1 },
      { date: '2026-07-02', present: 23, absent: 2 },
    ],
    payments,
    classes,
    remarks,
    progressHistory,
  });
}
