import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Fee, FeePayment, FeeSummary, FeeStructure } from '../models/fee.model';

@Injectable({
  providedIn: 'root'
})
export class FeeService {
  constructor() { }

  getFeesByStudent(studentId: string, academicYear: string): Observable<Fee[]> {
    const mockFees: Fee[] = [
      {
        id: '1',
        studentId,
        feeType: 'tuition',
        amount: 5000,
        dueDate: '2024-11-10',
        status: 'pending',
        term: 'Term 1',
        academicYear,
        description: 'Tuition Fee - Term 1'
      },
      {
        id: '2',
        studentId,
        feeType: 'transport',
        amount: 1000,
        dueDate: '2024-11-10',
        status: 'paid',
        term: 'Term 1',
        academicYear,
        description: 'Transport Fee - Term 1'
      },
      {
        id: '3',
        studentId,
        feeType: 'library',
        amount: 500,
        dueDate: '2024-11-10',
        status: 'paid',
        term: 'Term 1',
        academicYear,
        description: 'Library Fee - Annual'
      },
      {
        id: '4',
        studentId,
        feeType: 'exam',
        amount: 800,
        dueDate: '2024-12-01',
        status: 'pending',
        term: 'Term 1',
        academicYear,
        description: 'Examination Fee - Term 1'
      }
    ];
    return of(mockFees).pipe(delay(500));
  }

  getFeePayments(studentId: string): Observable<FeePayment[]> {
    const mockPayments: FeePayment[] = [
      {
        id: 'pay-1',
        feeId: '2',
        studentId,
        amount: 1000,
        paymentDate: '2024-10-15',
        paymentMethod: 'online',
        transactionId: 'TXN123456789',
        receiptNumber: 'RCP001',
        remarks: 'Paid via online banking'
      },
      {
        id: 'pay-2',
        feeId: '3',
        studentId,
        amount: 500,
        paymentDate: '2024-10-15',
        paymentMethod: 'online',
        transactionId: 'TXN123456790',
        receiptNumber: 'RCP002',
        remarks: 'Paid via online banking'
      }
    ];
    return of(mockPayments).pipe(delay(500));
  }

  getFeeSummary(studentId: string, academicYear: string): Observable<FeeSummary> {
    const mockSummary: FeeSummary = {
      studentId,
      totalFees: 7300,
      paidAmount: 1500,
      pendingAmount: 5800,
      overdueAmount: 0,
      nextDueDate: '2024-11-10',
      nextDueAmount: 5000,
      academicYear
    };
    return of(mockSummary).pipe(delay(500));
  }

  getFeeStructure(classId: string, academicYear: string): Observable<FeeStructure> {
    const mockStructure: FeeStructure = {
      classId,
      academicYear,
      fees: [
        { type: 'Tuition', amount: 20000, frequency: 'annually' },
        { type: 'Transport', amount: 4000, frequency: 'annually' },
        { type: 'Library', amount: 500, frequency: 'annually' },
        { type: 'Sports', amount: 1000, frequency: 'annually' },
        { type: 'Exam', amount: 2400, frequency: 'annually' }
      ],
      totalAnnualFee: 27900
    };
    return of(mockStructure).pipe(delay(500));
  }

  makePayment(feeId: string, amount: number, method: string): Observable<FeePayment> {
    const payment: FeePayment = {
      id: 'pay-' + Date.now(),
      feeId,
      studentId: 'student1',
      amount,
      paymentDate: new Date().toISOString(),
      paymentMethod: method as any,
      transactionId: 'TXN' + Date.now(),
      receiptNumber: 'RCP' + Date.now()
    };
    return of(payment).pipe(delay(1500));
  }
}
