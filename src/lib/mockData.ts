// ==========================================
// Mock Data for Adaptive Learning System
// ==========================================

import {
  Student, Teacher, College, Performance, Attendance,
  Assignment, LearningTask, Badge, Notification,
  SubjectAnalysis, AIReport
} from './types';

// ---- Colleges ----
export const mockColleges: College[] = [
  {
    id: 'col-001',
    name: 'Vellore Institute of Technology',
    uniqueId: 'VIT-2024',
    adminName: 'Dr. Rajesh Kumar',
    adminEmail: 'admin@vit.ac.in',
    password: 'admin123',
    createdAt: '2024-01-15T10:00:00Z',
  },
];

// ---- Students ----
export const mockStudents: Student[] = [
  {
    id: 'stu-001', name: 'Arjun Mehta', uniqueId: 'VIT2024CS001',
    department: 'Computer Science', year: 3, section: 'A',
    email: 'arjun@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 1, overallScore: 92,
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-002', name: 'Priya Sharma', uniqueId: 'VIT2024CS002',
    department: 'Computer Science', year: 3, section: 'A',
    email: 'priya@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 2, overallScore: 88,
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-003', name: 'Rahul Verma', uniqueId: 'VIT2024CS003',
    department: 'Computer Science', year: 3, section: 'A',
    email: 'rahul@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 5, overallScore: 74,
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-004', name: 'Ananya Reddy', uniqueId: 'VIT2024CS004',
    department: 'Computer Science', year: 3, section: 'A',
    email: 'ananya@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 3, overallScore: 85,
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-005', name: 'Vikram Singh', uniqueId: 'VIT2024CS005',
    department: 'Computer Science', year: 3, section: 'A',
    email: 'vikram@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 8, overallScore: 65,
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-006', name: 'Sneha Patel', uniqueId: 'VIT2024CS006',
    department: 'Computer Science', year: 3, section: 'A',
    email: 'sneha@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 4, overallScore: 82,
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-007', name: 'Karan Desai', uniqueId: 'VIT2024CS007',
    department: 'Computer Science', year: 3, section: 'B',
    email: 'karan@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 6, overallScore: 71,
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: 'stu-008', name: 'Meera Nair', uniqueId: 'VIT2024CS008',
    department: 'Computer Science', year: 3, section: 'B',
    email: 'meera@student.vit.ac.in', password: 'student123',
    collegeId: 'col-001', rank: 7, overallScore: 68,
    createdAt: '2024-02-01T10:00:00Z',
  },
];

// ---- Teachers ----
export const mockTeachers: Teacher[] = [
  {
    id: 'tea-001', name: 'Dr. Anita Desai', uniqueId: 'VIT-T001',
    department: 'Computer Science', subject: 'Data Structures',
    section: 'A', email: 'anita@vit.ac.in', password: 'teacher123',
    collegeId: 'col-001', createdAt: '2024-01-20T10:00:00Z',
  },
  {
    id: 'tea-002', name: 'Prof. Suresh Iyer', uniqueId: 'VIT-T002',
    department: 'Computer Science', subject: 'Machine Learning',
    section: 'A', email: 'suresh@vit.ac.in', password: 'teacher123',
    collegeId: 'col-001', createdAt: '2024-01-20T10:00:00Z',
  },
];

// ---- Performance Data ----
export const mockPerformance: Performance[] = [
  // Arjun - top performer
  { id: 'p-001', studentId: 'stu-001', subject: 'Data Structures', marks: 92, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-002', studentId: 'stu-001', subject: 'Machine Learning', marks: 88, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-003', studentId: 'stu-001', subject: 'Database Systems', marks: 95, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  { id: 'p-004', studentId: 'stu-001', subject: 'Web Development', marks: 90, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-18' },
  { id: 'p-005', studentId: 'stu-001', subject: 'Operating Systems', marks: 86, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-19' },
  { id: 'p-006', studentId: 'stu-001', subject: 'Data Structures', marks: 95, maxMarks: 100, semester: 5, examType: 'final', date: '2024-12-15' },
  { id: 'p-007', studentId: 'stu-001', subject: 'Machine Learning', marks: 91, maxMarks: 100, semester: 5, examType: 'final', date: '2024-12-16' },
  { id: 'p-008', studentId: 'stu-001', subject: 'Database Systems', marks: 97, maxMarks: 100, semester: 5, examType: 'final', date: '2024-12-17' },
  { id: 'p-009', studentId: 'stu-001', subject: 'Web Development', marks: 93, maxMarks: 100, semester: 5, examType: 'final', date: '2024-12-18' },
  { id: 'p-010', studentId: 'stu-001', subject: 'Operating Systems', marks: 89, maxMarks: 100, semester: 5, examType: 'final', date: '2024-12-19' },
  // Priya
  { id: 'p-011', studentId: 'stu-002', subject: 'Data Structures', marks: 85, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-012', studentId: 'stu-002', subject: 'Machine Learning', marks: 90, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-013', studentId: 'stu-002', subject: 'Database Systems', marks: 88, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  { id: 'p-014', studentId: 'stu-002', subject: 'Web Development', marks: 92, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-18' },
  { id: 'p-015', studentId: 'stu-002', subject: 'Operating Systems', marks: 82, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-19' },
  // Rahul - needs improvement
  { id: 'p-016', studentId: 'stu-003', subject: 'Data Structures', marks: 68, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-017', studentId: 'stu-003', subject: 'Machine Learning', marks: 55, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-018', studentId: 'stu-003', subject: 'Database Systems', marks: 72, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  { id: 'p-019', studentId: 'stu-003', subject: 'Web Development', marks: 78, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-18' },
  { id: 'p-020', studentId: 'stu-003', subject: 'Operating Systems', marks: 60, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-19' },
  // Vikram - weak student
  { id: 'p-021', studentId: 'stu-005', subject: 'Data Structures', marks: 58, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-022', studentId: 'stu-005', subject: 'Machine Learning', marks: 45, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-023', studentId: 'stu-005', subject: 'Database Systems', marks: 62, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  { id: 'p-024', studentId: 'stu-005', subject: 'Web Development', marks: 70, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-18' },
  { id: 'p-025', studentId: 'stu-005', subject: 'Operating Systems', marks: 52, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-19' },
  // Ananya
  { id: 'p-026', studentId: 'stu-004', subject: 'Data Structures', marks: 82, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-027', studentId: 'stu-004', subject: 'Machine Learning', marks: 85, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-028', studentId: 'stu-004', subject: 'Database Systems', marks: 90, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  { id: 'p-029', studentId: 'stu-004', subject: 'Web Development', marks: 88, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-18' },
  { id: 'p-030', studentId: 'stu-004', subject: 'Operating Systems', marks: 78, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-19' },
  // Sneha
  { id: 'p-031', studentId: 'stu-006', subject: 'Data Structures', marks: 80, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-15' },
  { id: 'p-032', studentId: 'stu-006', subject: 'Machine Learning', marks: 78, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-16' },
  { id: 'p-033', studentId: 'stu-006', subject: 'Database Systems', marks: 85, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-17' },
  { id: 'p-034', studentId: 'stu-006', subject: 'Web Development', marks: 82, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-18' },
  { id: 'p-035', studentId: 'stu-006', subject: 'Operating Systems', marks: 84, maxMarks: 100, semester: 5, examType: 'midterm', date: '2024-09-19' },
];

// ---- Attendance ----
export const mockAttendance: Attendance[] = [
  // Generate realistic attendance for Arjun (high attendance)
  ...Array.from({ length: 25 }, (_, i) => ({
    id: `att-001-${i}`,
    studentId: 'stu-001',
    date: `2024-10-${String(i + 1).padStart(2, '0')}`,
    status: (i === 5 || i === 18 ? 'absent' : i === 12 ? 'late' : 'present') as 'present' | 'absent' | 'late',
    subject: ['Data Structures', 'Machine Learning', 'Database Systems', 'Web Development', 'Operating Systems'][i % 5],
  })),
  // Vikram (lower attendance)
  ...Array.from({ length: 25 }, (_, i) => ({
    id: `att-005-${i}`,
    studentId: 'stu-005',
    date: `2024-10-${String(i + 1).padStart(2, '0')}`,
    status: (i % 3 === 0 ? 'absent' : i % 7 === 0 ? 'late' : 'present') as 'present' | 'absent' | 'late',
    subject: ['Data Structures', 'Machine Learning', 'Database Systems', 'Web Development', 'Operating Systems'][i % 5],
  })),
];

// ---- Assignments ----
export const mockAssignments: Assignment[] = [
  { id: 'asg-001', studentId: 'stu-001', title: 'Binary Tree Implementation', subject: 'Data Structures', status: 'graded', dueDate: '2024-10-15', grade: 95, maxGrade: 100, submittedAt: '2024-10-14' },
  { id: 'asg-002', studentId: 'stu-001', title: 'Neural Network from Scratch', subject: 'Machine Learning', status: 'graded', dueDate: '2024-10-20', grade: 88, maxGrade: 100, submittedAt: '2024-10-19' },
  { id: 'asg-003', studentId: 'stu-001', title: 'SQL Query Optimization', subject: 'Database Systems', status: 'submitted', dueDate: '2024-11-01', maxGrade: 100, submittedAt: '2024-10-30' },
  { id: 'asg-004', studentId: 'stu-001', title: 'React Dashboard Project', subject: 'Web Development', status: 'pending', dueDate: '2024-11-15', maxGrade: 100 },
  { id: 'asg-005', studentId: 'stu-001', title: 'Process Scheduling Simulator', subject: 'Operating Systems', status: 'pending', dueDate: '2024-11-20', maxGrade: 100 },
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
export const mockNotifications: Notification[] = [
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
    id: 'air-001',
    studentId: 'stu-001',
    type: 'performance',
    content: 'Arjun demonstrates exceptional aptitude across all subjects with consistent improvement. Database Systems is his strongest area with a 96% average.',
    recommendations: [
      'Challenge with advanced competitive programming',
      'Consider mentoring peers in Database Systems',
      'Explore research opportunities in ML',
    ],
    createdAt: '2024-11-01T10:00:00Z',
  },
  {
    id: 'air-002',
    studentId: 'stu-005',
    type: 'recommendation',
    content: 'Vikram needs immediate attention in Machine Learning and Operating Systems. Attendance is below 70% which correlates with lower performance.',
    recommendations: [
      'Schedule extra mentoring sessions for ML',
      'Provide simpler foundational resources for OS',
      'Monitor attendance closely with daily check-ins',
      'Assign practice quizzes for weak topics',
    ],
    createdAt: '2024-11-01T10:00:00Z',
  },
];

// ---- Weekly Performance Trend ----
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

// ---- Heatmap Data (day x subject) ----
export const performanceHeatmapData = [
  { day: 'Mon', 'Data Structures': 85, 'Machine Learning': 72, 'Database Systems': 90, 'Web Development': 88, 'Operating Systems': 76 },
  { day: 'Tue', 'Data Structures': 90, 'Machine Learning': 78, 'Database Systems': 92, 'Web Development': 85, 'Operating Systems': 80 },
  { day: 'Wed', 'Data Structures': 88, 'Machine Learning': 80, 'Database Systems': 95, 'Web Development': 90, 'Operating Systems': 82 },
  { day: 'Thu', 'Data Structures': 92, 'Machine Learning': 75, 'Database Systems': 88, 'Web Development': 92, 'Operating Systems': 78 },
  { day: 'Fri', 'Data Structures': 95, 'Machine Learning': 82, 'Database Systems': 90, 'Web Development': 87, 'Operating Systems': 85 },
];
