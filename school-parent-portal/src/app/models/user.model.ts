export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'parent' | 'student' | 'teacher' | 'admin';
  profileImage?: string;
}

export interface Parent extends User {
  role: 'parent';
  students: string[]; // Student IDs
  address: string;
  emergencyContact: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  expiresIn: number;
}
