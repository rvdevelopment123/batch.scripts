import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Student, StudentProfile } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private mockStudents: StudentProfile[] = [
    {
      id: 'student1',
      name: 'Emma Doe',
      rollNumber: 'STU001',
      class: '10',
      section: 'A',
      dateOfBirth: '2010-05-15',
      gender: 'female',
      bloodGroup: 'O+',
      profileImage: 'assets/images/student1.png',
      parentId: '1',
      admissionDate: '2020-04-01',
      academicYear: '2024-2025',
      address: '123 Main St, City, State 12345',
      medicalInfo: {
        allergies: ['Peanuts'],
        medications: [],
        conditions: [],
        doctorName: 'Dr. Smith',
        doctorPhone: '+1234567892'
      },
      emergencyContacts: [
        {
          name: 'John Doe',
          relationship: 'Father',
          phone: '+1234567890',
          email: 'john@example.com'
        },
        {
          name: 'Jane Doe',
          relationship: 'Mother',
          phone: '+1234567891',
          email: 'jane@example.com'
        }
      ]
    },
    {
      id: 'student2',
      name: 'Michael Doe',
      rollNumber: 'STU002',
      class: '8',
      section: 'B',
      dateOfBirth: '2012-08-22',
      gender: 'male',
      bloodGroup: 'A+',
      profileImage: 'assets/images/student2.png',
      parentId: '1',
      admissionDate: '2020-04-01',
      academicYear: '2024-2025',
      address: '123 Main St, City, State 12345',
      medicalInfo: {
        allergies: [],
        medications: [],
        conditions: ['Asthma'],
        doctorName: 'Dr. Johnson',
        doctorPhone: '+1234567893'
      },
      emergencyContacts: [
        {
          name: 'John Doe',
          relationship: 'Father',
          phone: '+1234567890',
          email: 'john@example.com'
        },
        {
          name: 'Jane Doe',
          relationship: 'Mother',
          phone: '+1234567891',
          email: 'jane@example.com'
        }
      ]
    }
  ];

  constructor() { }

  getStudentsByParentId(parentId: string): Observable<Student[]> {
    const students = this.mockStudents.filter(s => s.parentId === parentId);
    return of(students).pipe(delay(500));
  }

  getStudentById(studentId: string): Observable<StudentProfile | undefined> {
    const student = this.mockStudents.find(s => s.id === studentId);
    return of(student).pipe(delay(500));
  }

  updateStudentProfile(studentId: string, updates: Partial<StudentProfile>): Observable<StudentProfile> {
    const index = this.mockStudents.findIndex(s => s.id === studentId);
    if (index !== -1) {
      this.mockStudents[index] = { ...this.mockStudents[index], ...updates };
      return of(this.mockStudents[index]).pipe(delay(500));
    }
    throw new Error('Student not found');
  }

  getStudentImage(studentId: string): string {
    const student = this.mockStudents.find(s => s.id === studentId);
    return student?.profileImage || 'assets/images/default-avatar.png';
  }
}
