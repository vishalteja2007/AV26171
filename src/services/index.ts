// ==========================================
// Services Module — Barrel Export
// ==========================================

export {
  login,
  logout,
  getAuthUser,
  isAuthenticated,
  requireRole,
} from './authService';

export {
  getStudentById,
  getStudentsBySection,
  getStudentPerformance,
  getStudentAttendance,
  getTopPerformers,
  getAtRiskStudents,
  calculateAttendanceRate,
} from './studentService';
