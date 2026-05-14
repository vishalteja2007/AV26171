// ==========================================
// Adaptive Learning System — Core Type Definitions
// ==========================================
// All domain models, DTOs, and shared types.

// ---- Enums ----

export type UserRole = 'student' | 'teacher' | 'admin' | 'mentor';
export type ExamType = 'midterm' | 'final' | 'quiz' | 'assignment' | 'internal';
export type AttendanceStatus = 'present' | 'absent' | 'late';
export type TrendDirection = 'up' | 'down' | 'stable';
export type AssignmentStatus = 'pending' | 'submitted' | 'graded';
export type NotificationType = 'info' | 'warning' | 'success' | 'ai';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type TaskType = 'video' | 'quiz' | 'reading' | 'practice';
export type AIReportType = 'performance' | 'recommendation' | 'prediction' | 'study_plan';

// ---- Core Entities ----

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
  studentUniqueId: string;
  name: string;
  email: string;
  password: string;
  section: string;
  semester: number;
  department: string;
  year: number;
  collegeId: string;
  avatar?: string;
  rank?: number;
  attendancePercentage: number;
  performanceScore: number;
  weakSubjects: string[];
  improvementTrend: TrendDirection;
  overallScore?: number;
  createdAt: string;
}

export interface Teacher {
  id: string;
  teacherUniqueId: string;
  name: string;
  email: string;
  password: string;
  department: string;
  assignedSections: string[];
  assignedSubjects: string[];
  collegeId: string;
  avatar?: string;
  createdAt: string;
}

export interface Mentor {
  id: string;
  mentorUniqueId: string;
  name: string;
  email: string;
  department: string;
  specialization: string;
  assignedStudents: string[];
  collegeId: string;
  avatar?: string;
  rating: number;
  totalSessions: number;
  createdAt: string;
}

export interface PerformanceRecord {
  id: string;
  studentId: string;
  subject: string;
  marks: number;
  maxMarks: number;
  semester: number;
  examType: ExamType;
  date: string;
  percentile?: number;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
  subject: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  department: string;
  semester: number;
  credits: number;
  teacherId: string;
  collegeId: string;
}

export interface Section {
  id: string;
  name: string;
  department: string;
  year: number;
  semester: number;
  studentCount: number;
  classTeacherId: string;
  collegeId: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  averagePerformance: number;
  averageAttendance: number;
  topPerformers: number;
  atRiskStudents: number;
  totalSubjects: number;
  improvementRate: number;
}

// ---- Supporting Models ----

export interface Assignment {
  id: string;
  studentId: string;
  title: string;
  subject: string;
  status: AssignmentStatus;
  dueDate: string;
  grade?: number;
  maxGrade: number;
  submittedAt?: string;
}

export interface AIReport {
  id: string;
  studentId: string;
  type: AIReportType;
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
  userRole: UserRole;
  messages: ChatMessage[];
  createdAt: string;
}

export interface LearningTask {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: DifficultyLevel;
  completed: boolean;
  type: TaskType;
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
  type: NotificationType;
  read: boolean;
  createdAt: string;
}

export interface SubjectAnalysis {
  subject: string;
  score: number;
  trend: TrendDirection;
  recommendation: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  uniqueId: string;
  collegeId: string;
}

// ---- Backward Compatibility ----
// Alias for Performance type used in existing code
export type Performance = PerformanceRecord;
