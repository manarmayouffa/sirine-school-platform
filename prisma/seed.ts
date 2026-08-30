import { PrismaClient } from '@prisma/client';
import { assistants, classes, payments, progressHistory, remarks, staff, students, teachers } from '../lib/data';

const prisma = new PrismaClient();

async function main() {
  await prisma.progressPoint.deleteMany();
  await prisma.task.deleteMany();
  await prisma.remark.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.course.deleteMany();
  await prisma.student.deleteMany();
  await prisma.teacher.deleteMany();
  await prisma.assistant.deleteMany();
  await prisma.staffMember.deleteMany();
  await prisma.parent.deleteMany();

  const parent = await prisma.parent.create({
    data: {
      name: 'Mme. Souad',
      email: 'souad.parent@sirineschool.tn',
    },
  });

  const createdTeachers = await Promise.all(
    teachers.map((teacher) =>
      prisma.teacher.create({
        data: {
          name: teacher.name,
          subject: teacher.subject,
          status: teacher.status,
        },
      })
    )
  );

  const createdStudents = await Promise.all(
    students.map((student) =>
      prisma.student.create({
        data: {
          name: student.name,
          grade: student.grade,
          progress: student.progress,
          parentId: parent.id,
        },
      })
    )
  );

  await Promise.all(
    assistants.map((assistant) =>
      prisma.assistant.create({
        data: {
          name: assistant.name,
          role: assistant.role,
        },
      })
    )
  );

  await Promise.all(
    staff.map((member) =>
      prisma.staffMember.create({
        data: {
          name: member.name,
          position: member.position,
        },
      })
    )
  );

  await Promise.all(
    classes.map((course) =>
      prisma.course.create({
        data: {
          title: course.title,
          type: course.type,
          teacherId: createdTeachers.find((item) => item.name === course.teacher)?.id,
        },
      })
    )
  );

  await Promise.all(
    payments.map((payment) =>
      prisma.payment.create({
        data: {
          id: payment.id,
          studentId: createdStudents.find((item) => item.name === payment.student)?.id ?? createdStudents[0].id,
          amount: payment.amount,
          status: payment.status,
          method: payment.method,
        },
      })
    )
  );

  await Promise.all(
    remarks.map((remark) =>
      prisma.remark.create({
        data: {
          studentId: createdStudents.find((item) => item.name === remark.student)?.id ?? createdStudents[0].id,
          note: remark.note,
          author: remark.author,
        },
      })
    )
  );

  await Promise.all(
    progressHistory.map((point) =>
      prisma.progressPoint.create({
        data: {
          month: point.month,
          value: point.value,
          studentId: createdStudents[0].id,
        },
      })
    )
  );

  await Promise.all(
    [
      { date: '2026-06-30', present: 22, absent: 3 },
      { date: '2026-07-01', present: 24, absent: 1 },
      { date: '2026-07-02', present: 23, absent: 2 },
    ].map((record) =>
      prisma.attendance.create({ data: record })
    )
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
