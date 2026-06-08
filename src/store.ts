import { Student, Room, Complaint, LeaveRequest, Payment, Warden, ElectricityUsage, Admin } from './types';

// Helper to generate IDs
let idCounter = 100;
export const generateId = (prefix: string) => `${prefix}_${++idCounter}`;

// ==================== INITIAL DATA ====================

export const admins: Admin[] = [
  { admin_id: 'ADM001', name: 'Dr. Rajesh Kumar', email: 'admin@hostel.com', password: 'admin123' },
];

export const wardens: Warden[] = [
  { warden_id: 'WAR001', name: 'Mr. Suresh Patel', email: 'suresh@hostel.com', phone: '9876543210', password: 'warden123' },
  { warden_id: 'WAR002', name: 'Mrs. Anita Sharma', email: 'anita@hostel.com', phone: '9876543211', password: 'warden123' },
  { warden_id: 'WAR003', name: 'Mr. Vikram Singh', email: 'vikram@hostel.com', phone: '9876543212', password: 'warden123' },
];

export const rooms: Room[] = [
  { room_id: 'RM001', room_number: '101', floor: 1, capacity: 2, status: 'occupied' },
  { room_id: 'RM002', room_number: '102', floor: 1, capacity: 2, status: 'occupied' },
  { room_id: 'RM003', room_number: '103', floor: 1, capacity: 2, status: 'available' },
  { room_id: 'RM004', room_number: '104', floor: 1, capacity: 2, status: 'maintenance' },
  { room_id: 'RM005', room_number: '201', floor: 2, capacity: 2, status: 'occupied' },
  { room_id: 'RM006', room_number: '202', floor: 2, capacity: 2, status: 'available' },
  { room_id: 'RM007', room_number: '203', floor: 2, capacity: 2, status: 'occupied' },
  { room_id: 'RM008', room_number: '204', floor: 2, capacity: 2, status: 'available' },
  { room_id: 'RM009', room_number: '301', floor: 3, capacity: 2, status: 'occupied' },
  { room_id: 'RM010', room_number: '302', floor: 3, capacity: 2, status: 'available' },
  { room_id: 'RM011', room_number: '303', floor: 3, capacity: 2, status: 'occupied' },
  { room_id: 'RM012', room_number: '304', floor: 3, capacity: 2, status: 'maintenance' },
];

export const students: Student[] = [
  { student_id: 'STU001', name: 'Aarav Mehta', email: 'aarav@student.com', phone: '9001234501', course: 'Computer Science', year: 2, room_id: 'RM001', password: 'student123' },
  { student_id: 'STU002', name: 'Priya Sharma', email: 'priya@student.com', phone: '9001234502', course: 'Electronics', year: 3, room_id: 'RM001', password: 'student123' },
  { student_id: 'STU003', name: 'Rohan Gupta', email: 'rohan@student.com', phone: '9001234503', course: 'Mechanical', year: 1, room_id: 'RM002', password: 'student123' },
  { student_id: 'STU004', name: 'Sneha Reddy', email: 'sneha@student.com', phone: '9001234504', course: 'Civil', year: 4, room_id: 'RM002', password: 'student123' },
  { student_id: 'STU005', name: 'Karthik Nair', email: 'karthik@student.com', phone: '9001234505', course: 'Computer Science', year: 2, room_id: 'RM005', password: 'student123' },
  { student_id: 'STU006', name: 'Divya Iyer', email: 'divya@student.com', phone: '9001234506', course: 'Electrical', year: 3, room_id: 'RM005', password: 'student123' },
  { student_id: 'STU007', name: 'Amit Kumar', email: 'amit@student.com', phone: '9001234507', course: 'IT', year: 1, room_id: 'RM007', password: 'student123' },
  { student_id: 'STU008', name: 'Neha Singh', email: 'neha@student.com', phone: '9001234508', course: 'Computer Science', year: 2, room_id: 'RM007', password: 'student123' },
  { student_id: 'STU009', name: 'Rahul Verma', email: 'rahul@student.com', phone: '9001234509', course: 'Mechanical', year: 3, room_id: 'RM009', password: 'student123' },
  { student_id: 'STU010', name: 'Anjali Das', email: 'anjali@student.com', phone: '9001234510', course: 'Civil', year: 4, room_id: 'RM011', password: 'student123' },
  { student_id: 'STU011', name: 'Vikash Jha', email: 'vikash@student.com', phone: '9001234511', course: 'Electronics', year: 2, room_id: 'RM011', password: 'student123' },
  { student_id: 'STU012', name: 'Pooja Menon', email: 'pooja@student.com', phone: '9001234512', course: 'IT', year: 1, room_id: 'RM009', password: 'student123' },
];

export const complaints: Complaint[] = [
  { complaint_id: 'CMP001', student_id: 'STU001', warden_id: 'WAR001', description: 'Water leakage in bathroom ceiling causing damage to personal belongings.', category: 'Plumbing', status: 'in-progress', created_at: '2025-01-10' },
  { complaint_id: 'CMP002', student_id: 'STU003', warden_id: 'WAR001', description: 'Fan not working in the room, causing discomfort during hot weather.', category: 'Electrical', status: 'resolved', created_at: '2025-01-08' },
  { complaint_id: 'CMP003', student_id: 'STU005', warden_id: 'WAR002', description: 'WiFi connectivity is very poor in room 201, cannot attend online classes.', category: 'Network', status: 'pending', created_at: '2025-01-15' },
  { complaint_id: 'CMP004', student_id: 'STU007', warden_id: null, description: 'Broken window latch, security concern at night.', category: 'Furniture', status: 'pending', created_at: '2025-01-18' },
  { complaint_id: 'CMP005', student_id: 'STU009', warden_id: 'WAR003', description: 'Pest infestation in room 301, needs immediate fumigation.', category: 'Hygiene', status: 'in-progress', created_at: '2025-01-12' },
  { complaint_id: 'CMP006', student_id: 'STU002', warden_id: 'WAR001', description: 'Mess food quality has deteriorated significantly this month.', category: 'Food', status: 'resolved', created_at: '2024-12-20' },
  { complaint_id: 'CMP007', student_id: 'STU010', warden_id: null, description: 'Corridor lights on 3rd floor are not working since last week.', category: 'Electrical', status: 'pending', created_at: '2025-01-20' },
];

export const leaveRequests: LeaveRequest[] = [
  { leave_id: 'LR001', student_id: 'STU001', warden_id: 'WAR001', from_date: '2025-01-25', to_date: '2025-01-28', reason: 'Family function - sister wedding', status: 'approved' },
  { leave_id: 'LR002', student_id: 'STU003', warden_id: 'WAR001', from_date: '2025-02-01', to_date: '2025-02-03', reason: 'Medical appointment at hometown hospital', status: 'pending' },
  { leave_id: 'LR003', student_id: 'STU005', warden_id: 'WAR002', from_date: '2025-01-20', to_date: '2025-01-22', reason: 'Attend technical workshop at IIT Delhi', status: 'approved' },
  { leave_id: 'LR004', student_id: 'STU008', warden_id: null, from_date: '2025-02-05', to_date: '2025-02-07', reason: 'Personal emergency - family health issue', status: 'pending' },
  { leave_id: 'LR005', student_id: 'STU010', warden_id: 'WAR003', from_date: '2025-01-15', to_date: '2025-01-16', reason: 'Internship interview at Bangalore', status: 'rejected' },
  { leave_id: 'LR006', student_id: 'STU012', warden_id: null, from_date: '2025-02-10', to_date: '2025-02-14', reason: 'Going home for festival celebration', status: 'pending' },
];

export const payments: Payment[] = [
  { payment_id: 'PAY001', student_id: 'STU001', amount: 45000, payment_date: '2025-01-05', description: 'Hostel Fee - Semester 3', status: 'paid' },
  { payment_id: 'PAY002', student_id: 'STU001', amount: 2500, payment_date: '2025-01-10', description: 'Electricity Charges - December', status: 'paid' },
  { payment_id: 'PAY003', student_id: 'STU002', amount: 45000, payment_date: '2025-01-03', description: 'Hostel Fee - Semester 5', status: 'paid' },
  { payment_id: 'PAY004', student_id: 'STU003', amount: 45000, payment_date: '', description: 'Hostel Fee - Semester 1', status: 'pending' },
  { payment_id: 'PAY005', student_id: 'STU004', amount: 45000, payment_date: '2024-12-15', description: 'Hostel Fee - Semester 7', status: 'paid' },
  { payment_id: 'PAY006', student_id: 'STU005', amount: 3200, payment_date: '', description: 'Electricity Charges - January', status: 'overdue' },
  { payment_id: 'PAY007', student_id: 'STU006', amount: 45000, payment_date: '2025-01-08', description: 'Hostel Fee - Semester 5', status: 'paid' },
  { payment_id: 'PAY008', student_id: 'STU007', amount: 45000, payment_date: '', description: 'Hostel Fee - Semester 1', status: 'pending' },
  { payment_id: 'PAY009', student_id: 'STU008', amount: 45000, payment_date: '2025-01-02', description: 'Hostel Fee - Semester 3', status: 'paid' },
  { payment_id: 'PAY010', student_id: 'STU009', amount: 2800, payment_date: '', description: 'Electricity Charges - December', status: 'overdue' },
  { payment_id: 'PAY011', student_id: 'STU010', amount: 45000, payment_date: '2024-12-28', description: 'Hostel Fee - Semester 7', status: 'paid' },
  { payment_id: 'PAY012', student_id: 'STU011', amount: 45000, payment_date: '2025-01-12', description: 'Hostel Fee - Semester 3', status: 'paid' },
];

export const electricityUsage: ElectricityUsage[] = [
  { usage_id: 'EU001', room_id: 'RM001', month: '2024-08', units_consumed: 120, recorded_at: '2024-09-01' },
  { usage_id: 'EU002', room_id: 'RM001', month: '2024-09', units_consumed: 135, recorded_at: '2024-10-01' },
  { usage_id: 'EU003', room_id: 'RM001', month: '2024-10', units_consumed: 110, recorded_at: '2024-11-01' },
  { usage_id: 'EU004', room_id: 'RM001', month: '2024-11', units_consumed: 98, recorded_at: '2024-12-01' },
  { usage_id: 'EU005', room_id: 'RM001', month: '2024-12', units_consumed: 145, recorded_at: '2025-01-01' },
  { usage_id: 'EU006', room_id: 'RM001', month: '2025-01', units_consumed: 160, recorded_at: '2025-02-01' },
  { usage_id: 'EU007', room_id: 'RM002', month: '2024-08', units_consumed: 95, recorded_at: '2024-09-01' },
  { usage_id: 'EU008', room_id: 'RM002', month: '2024-09', units_consumed: 110, recorded_at: '2024-10-01' },
  { usage_id: 'EU009', room_id: 'RM002', month: '2024-10', units_consumed: 88, recorded_at: '2024-11-01' },
  { usage_id: 'EU010', room_id: 'RM002', month: '2024-11', units_consumed: 102, recorded_at: '2024-12-01' },
  { usage_id: 'EU011', room_id: 'RM002', month: '2024-12', units_consumed: 130, recorded_at: '2025-01-01' },
  { usage_id: 'EU012', room_id: 'RM002', month: '2025-01', units_consumed: 125, recorded_at: '2025-02-01' },
  { usage_id: 'EU013', room_id: 'RM005', month: '2024-08', units_consumed: 140, recorded_at: '2024-09-01' },
  { usage_id: 'EU014', room_id: 'RM005', month: '2024-09', units_consumed: 155, recorded_at: '2024-10-01' },
  { usage_id: 'EU015', room_id: 'RM005', month: '2024-10', units_consumed: 128, recorded_at: '2024-11-01' },
  { usage_id: 'EU016', room_id: 'RM005', month: '2024-11', units_consumed: 115, recorded_at: '2024-12-01' },
  { usage_id: 'EU017', room_id: 'RM005', month: '2024-12', units_consumed: 170, recorded_at: '2025-01-01' },
  { usage_id: 'EU018', room_id: 'RM005', month: '2025-01', units_consumed: 185, recorded_at: '2025-02-01' },
  { usage_id: 'EU019', room_id: 'RM007', month: '2024-10', units_consumed: 105, recorded_at: '2024-11-01' },
  { usage_id: 'EU020', room_id: 'RM007', month: '2024-11', units_consumed: 92, recorded_at: '2024-12-01' },
  { usage_id: 'EU021', room_id: 'RM007', month: '2024-12', units_consumed: 118, recorded_at: '2025-01-01' },
  { usage_id: 'EU022', room_id: 'RM007', month: '2025-01', units_consumed: 132, recorded_at: '2025-02-01' },
  { usage_id: 'EU023', room_id: 'RM009', month: '2024-10', units_consumed: 78, recorded_at: '2024-11-01' },
  { usage_id: 'EU024', room_id: 'RM009', month: '2024-11', units_consumed: 85, recorded_at: '2024-12-01' },
  { usage_id: 'EU025', room_id: 'RM009', month: '2024-12', units_consumed: 99, recorded_at: '2025-01-01' },
  { usage_id: 'EU026', room_id: 'RM009', month: '2025-01', units_consumed: 108, recorded_at: '2025-02-01' },
  { usage_id: 'EU027', room_id: 'RM011', month: '2024-10', units_consumed: 142, recorded_at: '2024-11-01' },
  { usage_id: 'EU028', room_id: 'RM011', month: '2024-11', units_consumed: 138, recorded_at: '2024-12-01' },
  { usage_id: 'EU029', room_id: 'RM011', month: '2024-12', units_consumed: 155, recorded_at: '2025-01-01' },
  { usage_id: 'EU030', room_id: 'RM011', month: '2025-01', units_consumed: 162, recorded_at: '2025-02-01' },
];

// Helper functions
export function getStudentsByRoom(roomId: string): Student[] {
  return students.filter(s => s.room_id === roomId);
}

export function getRoomByStudent(studentId: string): Room | undefined {
  const student = students.find(s => s.student_id === studentId);
  if (!student || !student.room_id) return undefined;
  return rooms.find(r => r.room_id === student.room_id);
}

export function getStudentName(studentId: string): string {
  return students.find(s => s.student_id === studentId)?.name || 'Unknown';
}

export function getWardenName(wardenId: string | null): string {
  if (!wardenId) return 'Unassigned';
  return wardens.find(w => w.warden_id === wardenId)?.name || 'Unknown';
}

export function getRoomNumber(roomId: string | null): string {
  if (!roomId) return 'Not Assigned';
  return rooms.find(r => r.room_id === roomId)?.room_number || 'Unknown';
}

export function getRoomOccupancy(roomId: string): number {
  return students.filter(s => s.room_id === roomId).length;
}
