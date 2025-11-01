export interface Fee {
  id: string;
  studentId: string;
  feeType: 'tuition' | 'transport' | 'library' | 'sports' | 'exam' | 'other';
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue' | 'partial';
  term: string;
  academicYear: string;
  description: string;
}

export interface FeePayment {
  id: string;
  feeId: string;
  studentId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: 'cash' | 'card' | 'online' | 'cheque' | 'bank_transfer';
  transactionId?: string;
  receiptNumber: string;
  remarks?: string;
}

export interface FeeSummary {
  studentId: string;
  totalFees: number;
  paidAmount: number;
  pendingAmount: number;
  overdueAmount: number;
  nextDueDate?: string;
  nextDueAmount?: number;
  academicYear: string;
}

export interface FeeStructure {
  classId: string;
  academicYear: string;
  fees: {
    type: string;
    amount: number;
    frequency: 'monthly' | 'quarterly' | 'annually' | 'one-time';
  }[];
  totalAnnualFee: number;
}
