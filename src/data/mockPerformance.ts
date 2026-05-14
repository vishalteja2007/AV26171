// ==========================================
// Mock Performance & Attendance Data
// ==========================================

import { PerformanceRecord, Attendance, DashboardStats } from '@/types';

export const mockPerformance: PerformanceRecord[] = [
  // Arjun - top performer
  { id: 'p-001', studentId: 'stu-001', subject: 'Data Structures', marks: 92, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-002', studentId: 'stu-001', subject: 'Machine Learning', marks: 88, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-003', studentId: 'stu-001', subject: 'Database Systems', marks: 95, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  { id: 'p-004', studentId: 'stu-001', subject: 'Web Development', marks: 90, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-18' },
  { id: 'p-005', studentId: 'stu-001', subject: 'Operating Systems', marks: 86, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-19' },
  { id: 'p-006', studentId: 'stu-001', subject: 'Data Structures', marks: 95, maxMarks: 100, semester: 5, examType: 'final', date: '2024-12-15' },
  { id: 'p-007', studentId: 'stu-001', subject: 'Machine Learning', marks: 91, maxMarks: 100, semester: 5, examType: 'final', date: '2024-12-16' },
  // Rahul - needs improvement
  { id: 'p-016', studentId: 'stu-003', subject: 'Data Structures', marks: 68, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-017', studentId: 'stu-003', subject: 'Machine Learning', marks: 55, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-018', studentId: 'stu-003', subject: 'Database Systems', marks: 72, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  // Vikram - weak
  { id: 'p-021', studentId: 'stu-005', subject: 'Data Structures', marks: 58, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-022', studentId: 'stu-005', subject: 'Machine Learning', marks: 45, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-023', studentId: 'stu-005', subject: 'Database Systems', marks: 62, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  { id: 'p-024', studentId: 'stu-005', subject: 'Web Development', marks: 70, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-18' },
  { id: 'p-025', studentId: 'stu-005', subject: 'Operating Systems', marks: 52, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-19' },
];

export const mockAttendance: Attendance[] = [
  ...Array.from({ length: 25 }, (_, i) => ({
    id: `att-001-${i}`,
    studentId: 'stu-001',
    date: `2024-10-${String(i + 1).padStart(2, '0')}`,
    status: (i === 5 || i === 18 ? 'absent' : i === 12 ? 'late' : 'present') as Attendance['status'],
    subject: ['Data Structures', 'Machine Learning', 'Database Systems', 'Web Development', 'Operating Systems'][i % 5],
  })),
  ...Array.from({ length: 25 }, (_, i) => ({
    id: `att-005-${i}`,
    studentId: 'stu-005',
    date: `2024-10-${String(i + 1).padStart(2, '0')}`,
    status: (i % 3 === 0 ? 'absent' : i % 7 === 0 ? 'late' : 'present') as Attendance['status'],
    subject: ['Data Structures', 'Machine Learning', 'Database Systems', 'Web Development', 'Operating Systems'][i % 5],
  })),
];

export const mockDashboardStats: DashboardStats = {
  totalStudents: 248,
  totalTeachers: 18,
  averagePerformance: 78.5,
  averageAttendance: 85.2,
  topPerformers: 42,
  atRiskStudents: 15,
  totalSubjects: 24,
  improvementRate: 12.4,
};

export const weeklyPerformanceData = [
  { week: 'Week 1', score: 78, tasks: 3, attendance: 90 },
  { week: 'Week 2', score: 82, tasks: 5, attendance: 95 },
  { week: 'Week 3', score: 80, tasks: 4, attendance: 85 },
  { week: 'Week 4', score: 85, tasks: 6, attendance: 100 },
  { week: 'Week 5', score: 88, tasks: 5, attendance: 95 },
  { week: 'Week 6', score: 87, tasks: 7, attendance: 90 },
  { week: 'Week 7', score: 91, tasks: 6, attendance: 100 },
  { week: 'Week 8', score: 92, tasks: 8, attendance: 95 },
];
