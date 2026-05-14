// ==========================================
// Data Module — Barrel Export
// ==========================================

export { mockStudents } from './mockStudents';
export { mockTeachers } from './mockTeachers';
export {
  mockPerformance,
  mockAttendance,
  mockDashboardStats,
  weeklyPerformanceData,
} from './mockPerformance';

// Re-export legacy mock data for backward compatibility
export {
  mockColleges,
  mockAssignments,
  mockLearningTasks,
  mockBadges,
  mockNotifications,
  mockSubjectAnalysis,
  mockAIReports,
  performanceHeatmapData,
} from '@/lib/mockData';
