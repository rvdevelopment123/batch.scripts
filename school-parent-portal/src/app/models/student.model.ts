export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  class: string;
  section: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  bloodGroup: string;
  profileImage?: string;
  parentId: string;
  admissionDate: string;
  academicYear: string;
}

export interface StudentProfile extends Student {
  address: string;
  medicalInfo?: MedicalInfo;
  emergencyContacts: EmergencyContact[];
}

export interface MedicalInfo {
  allergies: string[];
  medications: string[];
  conditions: string[];
  doctorName?: string;
  doctorPhone?: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}
