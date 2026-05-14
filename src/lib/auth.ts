// ==========================================
// Authentication Utilities (localStorage-based)
// ==========================================

import { AuthUser, UserRole } from './types';
import { mockStudents, mockTeachers, mockColleges } from './mockData';

const AUTH_KEY = 'adaptive_learning_auth';

export function login(email: string, password: string, role: UserRole): AuthUser | null {
  if (role === 'student') {
    const student = mockStudents.find(s => s.email === email && s.password === password);
    if (student) {
      const user: AuthUser = {
        id: student.id,
        name: student.name,
        email: student.email,
        role: 'student',
        uniqueId: student.uniqueId,
        collegeId: student.collegeId,
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      }
      return user;
    }
  }

  if (role === 'teacher') {
    const teacher = mockTeachers.find(t => t.email === email && t.password === password);
    if (teacher) {
      const user: AuthUser = {
        id: teacher.id,
        name: teacher.name,
        email: teacher.email,
        role: 'teacher',
        uniqueId: teacher.uniqueId,
        collegeId: teacher.collegeId,
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      }
      return user;
    }
  }

  if (role === 'admin') {
    const college = mockColleges.find(c => c.adminEmail === email && c.password === password);
    if (college) {
      const user: AuthUser = {
        id: college.id,
        name: college.adminName,
        email: college.adminEmail,
        role: 'admin',
        uniqueId: college.uniqueId,
        collegeId: college.id,
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      }
      return user;
    }
  }

  return null;
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_KEY);
  }
}

export function getAuthUser(): AuthUser | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(AUTH_KEY);
    if (data) {
      try {
        return JSON.parse(data) as AuthUser;
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function isAuthenticated(): boolean {
  return getAuthUser() !== null;
}

export function requireRole(requiredRole: UserRole): AuthUser | null {
  const user = getAuthUser();
  if (user && user.role === requiredRole) {
    return user;
  }
  return null;
}
