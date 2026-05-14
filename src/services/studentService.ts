// ==========================================
// Student Data Service
// ==========================================

import { mockStudents } from '@/data/mockStudents';
import { mockPerformance, mockAttendance } from '@/data/mockPerformance';
import { Student, PerformanceRecord, Attendance } from '@/types';

export function getStudentById(id: string): Student | undefined {
  return mockStudents.find(s => s.id === id);
}

export function getStudentsBySection(section: string): Student[] {
  return mockStudents.filter(s => s.section === section);
}

export function getStudentPerformance(studentId: string): PerformanceRecord[] {
  return mockPerformance.filter(p => p.studentId === studentId);
}

export function getStudentAttendance(studentId: string): Attendance[] {
  return mockAttendance.filter(a => a.studentId === studentId);
}

export function getTopPerformers(count: number = 5): Student[] {
  return [...mockStudents]
    .sort((a, b) => (b.performanceScore) - (a.performanceScore))
    .slice(0, count);
}

export function getAtRiskStudents(): Student[] {
  return mockStudents.filter(s => s.performanceScore < 70 || s.attendancePercentage < 75);
}

export function calculateAttendanceRate(studentId: string): { present: number; absent: number; late: number } {
  const records = getStudentAttendance(studentId);
  return {
    present: records.filter(a => a.status === 'present').length,
    absent: records.filter(a => a.status === 'absent').length,
    late: records.filter(a => a.status === 'late').length,
  };
}
