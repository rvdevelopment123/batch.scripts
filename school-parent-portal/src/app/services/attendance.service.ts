import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Attendance, AttendanceSummary, AttendanceCalendar } from '../models/attendance.model';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {
  constructor() { }

  getAttendanceByStudent(studentId: string, month: number, year: number): Observable<Attendance[]> {
    // Mock attendance data
    const mockAttendance: Attendance[] = this.generateMockAttendance(studentId, month, year);
    return of(mockAttendance).pipe(delay(500));
  }

  getAttendanceSummary(studentId: string, month: number, year: number): Observable<AttendanceSummary> {
    const mockSummary: AttendanceSummary = {
      studentId,
      totalDays: 22,
      presentDays: 20,
      absentDays: 1,
      lateDays: 1,
      excusedDays: 0,
      attendancePercentage: 90.9,
      month: this.getMonthName(month),
      year
    };
    return of(mockSummary).pipe(delay(500));
  }

  getAttendanceCalendar(studentId: string, month: number, year: number): Observable<AttendanceCalendar[]> {
    const calendar: AttendanceCalendar[] = [];
    const daysInMonth = new Date(year, month, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month - 1, day);
      const dayOfWeek = date.getDay();
      
      let status: AttendanceCalendar['status'];
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        status = 'weekend';
      } else if (Math.random() > 0.9) {
        status = 'absent';
      } else if (Math.random() > 0.95) {
        status = 'late';
      } else {
        status = 'present';
      }

      calendar.push({
        date: date.toISOString().split('T')[0],
        status,
        remarks: status === 'absent' ? 'Sick leave' : undefined
      });
    }

    return of(calendar).pipe(delay(500));
  }

  private generateMockAttendance(studentId: string, month: number, year: number): Attendance[] {
    const attendance: Attendance[] = [];
    const daysInMonth = new Date(year, month, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month - 1, day);
      const dayOfWeek = date.getDay();
      
      // Skip weekends
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        const status = Math.random() > 0.1 ? 'present' : 'absent';
        attendance.push({
          id: `att-${studentId}-${date.toISOString().split('T')[0]}`,
          studentId,
          date: date.toISOString().split('T')[0],
          status,
          markedBy: 'teacher1',
          markedAt: date.toISOString(),
          remarks: status === 'absent' ? 'Sick leave' : undefined
        });
      }
    }

    return attendance;
  }

  private getMonthName(month: number): string {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[month - 1];
  }
}
