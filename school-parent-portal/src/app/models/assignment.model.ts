export interface Assignment {
  id: string;
  title: string;
  subject: string;
  description: string;
  assignedDate: string;
  dueDate: string;
  totalMarks: number;
  attachments?: string[];
  teacherId: string;
  teacherName: string;
  classId: string;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedDate: string;
  attachments: string[];
  remarks?: string;
  marksObtained?: number;
  feedback?: string;
  gradedDate?: string;
  status: 'submitted' | 'graded' | 'resubmit';
}

export interface Homework {
  id: string;
  subject: string;
  title: string;
  description: string;
  date: string;
  dueDate: string;
  completed: boolean;
  classId: string;
}
