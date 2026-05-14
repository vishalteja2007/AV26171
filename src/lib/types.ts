// ==========================================
// Adaptive Learning System - Type Definitions
// ==========================================

export interface College {
  id: string;
  name: string;
  uniqueId: string;
  adminName: string;
  adminEmail: string;
  password: string;
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  uniqueId: string;
  department: string;
  year: number;
  section: string;
  email: string;
  password: string;
  collegeId: string;
  avatar?: string;
  rank?: number;
  overallScore?: number;
  createdAt: string;
}

export interface Teacher {
  id: string;
  name: string;
  uniqueId: string;
  department: string;
  subject: string;
  section: string;
  email: string;
  password: string;
  collegeId: string;
  avatar?: string;
  createdAt: string;
}

export interface Performance {
  id: string;
  studentId: string;
  subject: string;
  marks: number;
  maxMarks: number;
  semester: number;
  examType: 'midterm' | 'final' | 'quiz' | 'assignment';
  date: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  subject: string;
}

export interface Assignment {
  id: string;
  studentId: string;
  title: string;
  subject: string;
  status: 'pending' | 'submitted' | 'graded';
  dueDate: string;
  grade?: number;
  maxGrade: number;
  submittedAt?: string;
}

export interface AIReport {
  id: string;
  studentId: string;
  type: 'performance' | 'recommendation' | 'prediction' | 'study_plan';
  content: string;
  recommendations: string[];
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatHistory {
  id: string;
  userId: string;
  userRole: 'student' | 'teacher';
  messages: ChatMessage[];
  createdAt: string;
}

export interface LearningTask {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
  completed: boolean;
  type: 'video' | 'quiz' | 'reading' | 'practice';
  url?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'ai';
  read: boolean;
  createdAt: string;
}

export interface SubjectAnalysis {
  subject: string;
  score: number;
  trend: 'up' | 'down' | 'stable';
  recommendation: string;
}

export type UserRole = 'student' | 'teacher' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  uniqueId: string;
  collegeId: string;
}
