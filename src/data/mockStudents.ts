// ==========================================
// Mock Student Data with Extended Fields
// ==========================================

import { Student } from '@/types';

export const mockStudents: Student[] = [
  {
    id: 'stu-001', studentUniqueId: 'VIT2024CS001', name: 'Arjun Mehta',
    department: 'Computer Science', year: 3, section: 'A', semester: 5,
    email: 'arjun@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 1, overallScore: 92,
    attendancePercentage: 92, performanceScore: 92,
    weakSubjects: [], improvementTrend: 'up',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-002', studentUniqueId: 'VIT2024CS002', name: 'Priya Sharma',
    department: 'Computer Science', year: 3, section: 'A', semester: 5,
    email: 'priya@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 2, overallScore: 88,
    attendancePercentage: 88, performanceScore: 88,
    weakSubjects: ['Operating Systems'], improvementTrend: 'up',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-003', studentUniqueId: 'VIT2024CS003', name: 'Rahul Verma',
    department: 'Computer Science', year: 3, section: 'A', semester: 5,
    email: 'rahul@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 5, overallScore: 74,
    attendancePercentage: 78, performanceScore: 74,
    weakSubjects: ['Machine Learning', 'Operating Systems'], improvementTrend: 'stable',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-004', studentUniqueId: 'VIT2024CS004', name: 'Ananya Reddy',
    department: 'Computer Science', year: 3, section: 'A', semester: 5,
    email: 'ananya@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 3, overallScore: 85,
    attendancePercentage: 90, performanceScore: 85,
    weakSubjects: ['Operating Systems'], improvementTrend: 'up',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-005', studentUniqueId: 'VIT2024CS005', name: 'Vikram Singh',
    department: 'Computer Science', year: 3, section: 'A', semester: 5,
    email: 'vikram@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 8, overallScore: 65,
    attendancePercentage: 68, performanceScore: 65,
    weakSubjects: ['Machine Learning', 'Operating Systems', 'Data Structures'], improvementTrend: 'down',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-006', studentUniqueId: 'VIT2024CS006', name: 'Sneha Patel',
    department: 'Computer Science', year: 3, section: 'A', semester: 5,
    email: 'sneha@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 4, overallScore: 82,
    attendancePercentage: 85, performanceScore: 82,
    weakSubjects: [], improvementTrend: 'stable',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-007', studentUniqueId: 'VIT2024CS007', name: 'Karan Desai',
    department: 'Computer Science', year: 3, section: 'B', semester: 5,
    email: 'karan@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 6, overallScore: 71,
    attendancePercentage: 75, performanceScore: 71,
    weakSubjects: ['Machine Learning'], improvementTrend: 'up',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-008', studentUniqueId: 'VIT2024CS008', name: 'Meera Nair',
    department: 'Computer Science', year: 3, section: 'B', semester: 5,
    email: 'meera@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 7, overallScore: 68,
    attendancePercentage: 72, performanceScore: 68,
    weakSubjects: ['Data Structures', 'Operating Systems'], improvementTrend: 'down',
    createdAt: '2024-02-01T10:00:00Z',
  },
];
