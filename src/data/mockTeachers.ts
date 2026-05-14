// ==========================================
// Mock Teacher Data with Extended Fields
// ==========================================

import { Teacher } from '@/types';

export const mockTeachers: Teacher[] = [
  {
    id: 'tea-001', teacherUniqueId: 'VIT-T001', name: 'Dr. Anita Desai',
    department: 'Computer Science',
    assignedSubjects: ['Data Structures', 'Database Systems'],
    assignedSections: ['A', 'B'],
    email: 'anita@vit.ac.in', password: 'teacher123',
    collegeId: 'col-001', createdAt: '2024-01-20T10:00:00Z',
  },
  {
    id: 'tea-002', teacherUniqueId: 'VIT-T002', name: 'Prof. Suresh Iyer',
    department: 'Computer Science',
    assignedSubjects: ['Machine Learning', 'Operating Systems'],
    assignedSections: ['A'],
    email: 'suresh@vit.ac.in', password: 'teacher123',
    collegeId: 'col-001', createdAt: '2024-01-20T10:00:00Z',
  },
  {
    id: 'tea-003', teacherUniqueId: 'VIT-T003', name: 'Dr. Kavitha Rajan',
    department: 'Computer Science',
    assignedSubjects: ['Web Development'],
    assignedSections: ['A', 'B'],
    email: 'kavitha@vit.ac.in', password: 'teacher123',
    collegeId: 'col-001', createdAt: '2024-02-05T10:00:00Z',
  },
];
