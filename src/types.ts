export interface Student {
  student_id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  year: number;
  room_id: string | null;
  password: string;
}

export interface Room {
  room_id: string;
  room_number: string;
  floor: number;
  capacity: number;
  status: 'available' | 'occupied' | 'maintenance';
}

export interface Complaint {
  complaint_id: string;
  student_id: string;
  warden_id: string | null;
  description: string;
  category: string;
  status: 'pending' | 'in-progress' | 'resolved' | 'rejected';
  created_at: string;
}

export interface LeaveRequest {
  leave_id: string;
  student_id: string;
  warden_id: string | null;
  from_date: string;
  to_date: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface Payment {
  payment_id: string;
  student_id: string;
  amount: number;
  payment_date: string;
  description: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface Warden {
  warden_id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface ElectricityUsage {
  usage_id: string;
  room_id: string;
  month: string;
  units_consumed: number;
  recorded_at: string;
}

export interface Admin {
  admin_id: string;
  name: string;
  email: string;
  password: string;
}

export type UserRole = 'admin' | 'warden' | 'student';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
