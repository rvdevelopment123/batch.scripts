import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Grade, SubjectGrade, ReportCard, AcademicPerformance } from '../models/grade.model';

@Injectable({
  providedIn: 'root'
})
export class GradeService {
  constructor() { }

  getGradesByStudent(studentId: string, term: string): Observable<Grade[]> {
    const mockGrades: Grade[] = [
      {
        id: '1',
        studentId,
        subject: 'Mathematics',
        examType: 'midterm',
        examName: 'Mid-Term Exam',
        marksObtained: 85,
        totalMarks: 100,
        percentage: 85,
        grade: 'A',
        date: '2024-10-15',
        term,
        academicYear: '2024-2025'
      },
      {
        id: '2',
        studentId,
        subject: 'Science',
        examType: 'midterm',
        examName: 'Mid-Term Exam',
        marksObtained: 92,
        totalMarks: 100,
        percentage: 92,
        grade: 'A+',
        date: '2024-10-16',
        term,
        academicYear: '2024-2025'
      },
      {
        id: '3',
        studentId,
        subject: 'English',
        examType: 'midterm',
        examName: 'Mid-Term Exam',
        marksObtained: 78,
        totalMarks: 100,
        percentage: 78,
        grade: 'B+',
        date: '2024-10-17',
        term,
        academicYear: '2024-2025'
      }
    ];
    return of(mockGrades).pipe(delay(500));
  }

  getSubjectGrades(studentId: string, term: string): Observable<SubjectGrade[]> {
    const mockSubjectGrades: SubjectGrade[] = [
      {
        subject: 'Mathematics',
        teacher: 'Mr. Anderson',
        grades: [],
        average: 85,
        overallGrade: 'A'
      },
      {
        subject: 'Science',
        teacher: 'Mrs. Johnson',
        grades: [],
        average: 92,
        overallGrade: 'A+'
      },
      {
        subject: 'English',
        teacher: 'Ms. Williams',
        grades: [],
        average: 78,
        overallGrade: 'B+'
      }
    ];
    return of(mockSubjectGrades).pipe(delay(500));
  }

  getReportCard(studentId: string, term: string): Observable<ReportCard> {
    const mockReportCard: ReportCard = {
      id: 'rc-1',
      studentId,
      term,
      academicYear: '2024-2025',
      subjects: [
        {
          subject: 'Mathematics',
          teacher: 'Mr. Anderson',
          grades: [],
          average: 85,
          overallGrade: 'A'
        },
        {
          subject: 'Science',
          teacher: 'Mrs. Johnson',
          grades: [],
          average: 92,
          overallGrade: 'A+'
        },
        {
          subject: 'English',
          teacher: 'Ms. Williams',
          grades: [],
          average: 78,
          overallGrade: 'B+'
        },
        {
          subject: 'History',
          teacher: 'Mr. Brown',
          grades: [],
          average: 88,
          overallGrade: 'A'
        },
        {
          subject: 'Geography',
          teacher: 'Mrs. Davis',
          grades: [],
          average: 82,
          overallGrade: 'A-'
        }
      ],
      overallPercentage: 85,
      overallGrade: 'A',
      rank: 5,
      totalStudents: 45,
      attendance: 95,
      remarks: 'Excellent performance. Keep up the good work!',
      issuedDate: '2024-11-01'
    };
    return of(mockReportCard).pipe(delay(500));
  }

  getAcademicPerformance(studentId: string): Observable<AcademicPerformance> {
    const mockPerformance: AcademicPerformance = {
      studentId,
      currentTerm: 'Term 1',
      overallAverage: 85,
      subjectPerformance: [
        { subject: 'Mathematics', average: 85, trend: 'stable' },
        { subject: 'Science', average: 92, trend: 'improving' },
        { subject: 'English', average: 78, trend: 'declining' },
        { subject: 'History', average: 88, trend: 'improving' },
        { subject: 'Geography', average: 82, trend: 'stable' }
      ]
    };
    return of(mockPerformance).pipe(delay(500));
  }
}
