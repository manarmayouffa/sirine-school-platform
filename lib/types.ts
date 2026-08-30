export type SiteInfo = {
  name: string;
  description: string;
};

export type StatItem = {
  label: string;
  value: number;
};

export type Teacher = {
  id: number;
  name: string;
  subject: string;
  status: string;
};

export type Assistant = {
  id: number;
  name: string;
  role: string;
};

export type StaffMember = {
  id: number;
  name: string;
  position: string;
};

export type Student = {
  id: number;
  name: string;
  grade: string;
  progress: number;
};

export type Attendance = {
  date: string;
  present: number;
  absent: number;
};

export type Payment = {
  id: string;
  student: string;
  amount: number;
  status: string;
  method: string;
  date?: string;
};

export type SchoolClass = {
  id: number;
  title: string;
  type: string;
  teacher: string;
  attachmentName?: string;
  attachmentUrl?: string;
  attachmentType?: string;
};

export type Remark = {
  student: string;
  note: string;
  author: string;
};

export type Task = {
  id: number;
  student: string;
  title: string;
  due: string;
  status: string;
};

export type ProgressPoint = {
  month: string;
  value: number;
};
