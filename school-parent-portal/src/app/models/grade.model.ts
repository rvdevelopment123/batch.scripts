export interface Grade {
  id: string;
  studentId: string;
  subject: string;
  examType: 'midterm' | 'final' | 'quiz' | 'assignment' | 'project';
  examName: string;
  marksObtained: number;
  totalMarks: number;
  percentage: number;
  grade: string;
  remarks?: string;
  date: string;
  term: string;
  academicYear: string;
}

export interface SubjectGrade {
  subject: string;
  teacher: string;
  grades: Grade[];
  average: number;
  overallGrade: string;
}

export interface ReportCard {
  id: string;
  studentId: string;
  term: string;
  academicYear: string;
  subjects: SubjectGrade[];
  overallPercentage: number;
  overallGrade: string;
  rank?: number;
  totalStudents?: number;
  attendance: number;
  remarks: string;
  issuedDate: string;
}

export interface AcademicPerformance {
  studentId: string;
  currentTerm: string;
  overallAverage: number;
  subjectPerformance: {
    subject: string;
    average: number;
    trend: 'improving' | 'declining' | 'stable';
  }[];
}
