// ==========================================
// Mock Data for Adaptive Learning System
// ==========================================

import type {
  Assignment, LearningTask, Badge,
  SubjectAnalysis, AIReport,
} from '@/types';

// Re-export students/teachers from new data module
export { mockStudents } from '@/data/mockStudents';
export { mockTeachers } from '@/data/mockTeachers';
export { mockPerformance, mockAttendance, weeklyPerformanceData } from '@/data/mockPerformance';

// ---- Colleges ----
export const mockColleges = [
  {
    id: 'college-001',
    uniqueId: 'AV26',
    name: 'AV College',
    adminName: 'Vishal',
    adminEmail: 'vishaltejakatta77@gmail.com',
    password: '12345678',
  },
];

// ---- Assignments ----
export const mockAssignments: Assignment[] = [
  { id: 'asg-001', studentId: 'stu-001', title: 'Binary Tree Implementation', subject: 'Data Structures', status: 'graded', dueDate: '2024-10-15', grade: 95, maxGrade: 100, submittedAt: '2024-10-14' },
  { id: 'asg-002', studentId: 'stu-001', title: 'Neural Network from Scratch', subject: 'Machine Learning', status: 'graded', dueDate: '2024-10-20', grade: 88, maxGrade: 100, submittedAt: '2024-10-19' },
  { id: 'asg-003', studentId: 'stu-001', title: 'SQL Query Optimization', subject: 'Database Systems', status: 'submitted', dueDate: '2024-11-01', maxGrade: 100, submittedAt: '2024-10-30' },
  { id: 'asg-004', studentId: 'stu-001', title: 'React Dashboard Project', subject: 'Web Development', status: 'pending', dueDate: '2024-11-15', maxGrade: 100 },
  { id: 'asg-005', studentId: 'stu-001', title: 'Process Scheduling Simulator', subject: 'Operating Systems', status: 'pending', dueDate: '2024-11-20', maxGrade: 100 },
  { id: 'asg-006', studentId: 'stu-003', title: 'Sorting Algorithms Lab', subject: 'Data Structures', status: 'pending', dueDate: '2024-11-18', maxGrade: 100 },
  { id: 'asg-007', studentId: 'stu-005', title: 'Linear Regression Project', subject: 'Machine Learning', status: 'pending', dueDate: '2024-11-22', maxGrade: 100 },
];

// ---- Learning Tasks ----
export const mockLearningTasks: LearningTask[] = [
  { id: 'lt-001', title: 'Watch: Advanced Tree Algorithms', description: 'Learn about AVL trees and Red-Black trees', subject: 'Data Structures', difficulty: 'hard', completed: false, type: 'video', url: 'https://youtube.com' },
  { id: 'lt-002', title: 'Practice: Gradient Descent Quiz', description: 'Test your understanding of optimization algorithms', subject: 'Machine Learning', difficulty: 'medium', completed: false, type: 'quiz' },
  { id: 'lt-003', title: 'Read: Database Normalization', description: 'Understanding 1NF, 2NF, 3NF, and BCNF', subject: 'Database Systems', difficulty: 'easy', completed: true, type: 'reading' },
  { id: 'lt-004', title: 'Practice: REST API Design', description: 'Build a RESTful API with authentication', subject: 'Web Development', difficulty: 'medium', completed: false, type: 'practice' },
  { id: 'lt-005', title: 'Watch: Memory Management Deep Dive', description: 'Virtual memory, paging, and segmentation', subject: 'Operating Systems', difficulty: 'hard', completed: false, type: 'video', url: 'https://youtube.com' },
  { id: 'lt-006', title: 'Practice: Dynamic Programming', description: 'Solve 5 classic DP problems', subject: 'Data Structures', difficulty: 'hard', completed: false, type: 'practice' },
];

// ---- Badges ----
export const mockBadges: Badge[] = [
  { id: 'b-001', name: 'Quick Learner', description: 'Complete 5 learning tasks in a day', icon: '⚡', earned: true, earnedDate: '2024-10-10' },
  { id: 'b-002', name: 'Perfect Score', description: 'Score 100% on any exam', icon: '🏆', earned: true, earnedDate: '2024-09-20' },
  { id: 'b-003', name: 'Streak Master', description: '30-day attendance streak', icon: '🔥', earned: false },
  { id: 'b-004', name: 'AI Explorer', description: 'Use AI assistant 50 times', icon: '🤖', earned: true, earnedDate: '2024-10-25' },
  { id: 'b-005', name: 'Top Performer', description: 'Rank #1 in your section', icon: '👑', earned: true, earnedDate: '2024-10-01' },
  { id: 'b-006', name: 'Code Warrior', description: 'Submit 20 assignments on time', icon: '⚔️', earned: false },
];

// ---- Notifications ----
export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'ai';
  read: boolean;
  createdAt: string;
}

export const mockNotifications: AppNotification[] = [
  { id: 'n-001', title: 'Assignment Due', message: 'React Dashboard Project is due in 3 days', type: 'warning', read: false, createdAt: '2024-11-12T10:00:00Z' },
  { id: 'n-002', title: 'AI Recommendation', message: 'Based on your performance, focus on Machine Learning fundamentals', type: 'ai', read: false, createdAt: '2024-11-11T14:00:00Z' },
  { id: 'n-003', title: 'New Badge Earned!', message: 'You earned the AI Explorer badge', type: 'success', read: true, createdAt: '2024-10-25T09:00:00Z' },
  { id: 'n-004', title: 'Mentor Feedback', message: 'Dr. Anita Desai left feedback on your Data Structures assignment', type: 'info', read: false, createdAt: '2024-11-10T16:00:00Z' },
];

// ---- Subject Analysis ----
export const mockSubjectAnalysis: SubjectAnalysis[] = [
  { subject: 'Data Structures', score: 93, trend: 'up', recommendation: 'Excellent progress! Try competitive programming challenges.' },
  { subject: 'Machine Learning', score: 89, trend: 'up', recommendation: 'Strong fundamentals. Explore advanced neural architectures.' },
  { subject: 'Database Systems', score: 96, trend: 'up', recommendation: 'Outstanding! Consider learning NoSQL databases.' },
  { subject: 'Web Development', score: 91, trend: 'stable', recommendation: 'Good work. Focus on backend frameworks next.' },
  { subject: 'Operating Systems', score: 87, trend: 'up', recommendation: 'Improving steadily. Practice system design problems.' },
];

// ---- AI Reports ----
export const mockAIReports: AIReport[] = [
  {
    id: 'air-001', studentId: 'stu-001', type: 'performance',
    content: 'Arjun demonstrates exceptional aptitude across all subjects with consistent improvement.',
    recommendations: ['Challenge with advanced competitive programming', 'Consider mentoring peers', 'Explore research opportunities in ML'],
    createdAt: '2024-11-01T10:00:00Z',
  },
  {
    id: 'air-002', studentId: 'stu-005', type: 'recommendation',
    content: 'Vikram needs immediate attention in Machine Learning and Operating Systems.',
    recommendations: ['Schedule extra mentoring sessions for ML', 'Provide simpler foundational resources for OS', 'Monitor attendance closely'],
    createdAt: '2024-11-01T10:00:00Z',
  },
];

// ---- Heatmap Data ----
export const performanceHeatmapData = [
  { day: 'Mon', 'Data Structures': 85, 'Machine Learning': 72, 'Database Systems': 90, 'Web Development': 88, 'Operating Systems': 76 },
  { day: 'Tue', 'Data Structures': 90, 'Machine Learning': 78, 'Database Systems': 92, 'Web Development': 85, 'Operating Systems': 80 },
  { day: 'Wed', 'Data Structures': 88, 'Machine Learning': 80, 'Database Systems': 95, 'Web Development': 90, 'Operating Systems': 82 },
  { day: 'Thu', 'Data Structures': 92, 'Machine Learning': 75, 'Database Systems': 88, 'Web Development': 92, 'Operating Systems': 78 },
  { day: 'Fri', 'Data Structures': 95, 'Machine Learning': 82, 'Database Systems': 90, 'Web Development': 87, 'Operating Systems': 85 },
];
