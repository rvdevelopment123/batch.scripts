export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  remarks?: string;
  markedBy: string;
  markedAt: string;
}

export interface AttendanceSummary {
  studentId: string;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  excusedDays: number;
  attendancePercentage: number;
  month: string;
  year: number;
}

export interface AttendanceCalendar {
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused' | 'holiday' | 'weekend';
  remarks?: string;
}
