import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Assignment, AssignmentSubmission, Homework } from '../models/assignment.model';

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {
  constructor() { }

  getAssignmentsByStudent(studentId: string): Observable<Assignment[]> {
    const mockAssignments: Assignment[] = [
      {
        id: '1',
        title: 'Algebra Problem Set',
        subject: 'Mathematics',
        description: 'Complete exercises 1-20 from Chapter 5',
        assignedDate: '2024-10-20',
        dueDate: '2024-10-27',
        totalMarks: 50,
        teacherId: 'teacher1',
        teacherName: 'Mr. Anderson',
        classId: 'class1',
        status: 'pending'
      },
      {
        id: '2',
        title: 'Science Project: Solar System',
        subject: 'Science',
        description: 'Create a model of the solar system with labels',
        assignedDate: '2024-10-15',
        dueDate: '2024-11-05',
        totalMarks: 100,
        attachments: ['project-guidelines.pdf'],
        teacherId: 'teacher2',
        teacherName: 'Mrs. Johnson',
        classId: 'class1',
        status: 'submitted'
      },
      {
        id: '3',
        title: 'Essay: My Summer Vacation',
        subject: 'English',
        description: 'Write a 500-word essay about your summer vacation',
        assignedDate: '2024-10-10',
        dueDate: '2024-10-18',
        totalMarks: 25,
        teacherId: 'teacher3',
        teacherName: 'Ms. Williams',
        classId: 'class1',
        status: 'graded'
      }
    ];
    return of(mockAssignments).pipe(delay(500));
  }

  getAssignmentSubmission(assignmentId: string, studentId: string): Observable<AssignmentSubmission | null> {
    if (assignmentId === '2') {
      const mockSubmission: AssignmentSubmission = {
        id: 'sub-1',
        assignmentId,
        studentId,
        submittedDate: '2024-10-25',
        attachments: ['solar-system-model.jpg'],
        remarks: 'Completed as per guidelines',
        status: 'submitted'
      };
      return of(mockSubmission).pipe(delay(500));
    }
    return of(null).pipe(delay(500));
  }

  getHomeworkByStudent(studentId: string): Observable<Homework[]> {
    const mockHomework: Homework[] = [
      {
        id: '1',
        subject: 'Mathematics',
        title: 'Practice Problems',
        description: 'Solve problems 1-10 from textbook page 45',
        date: '2024-10-28',
        dueDate: '2024-10-29',
        completed: false,
        classId: 'class1'
      },
      {
        id: '2',
        subject: 'Science',
        title: 'Read Chapter 7',
        description: 'Read and make notes on Chapter 7: Energy',
        date: '2024-10-28',
        dueDate: '2024-10-30',
        completed: true,
        classId: 'class1'
      }
    ];
    return of(mockHomework).pipe(delay(500));
  }

  submitAssignment(assignmentId: string, studentId: string, files: string[], remarks: string): Observable<AssignmentSubmission> {
    const submission: AssignmentSubmission = {
      id: 'sub-' + Date.now(),
      assignmentId,
      studentId,
      submittedDate: new Date().toISOString(),
      attachments: files,
      remarks,
      status: 'submitted'
    };
    return of(submission).pipe(delay(1000));
  }
}
