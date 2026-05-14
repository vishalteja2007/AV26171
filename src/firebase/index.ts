// ==========================================
// Firebase Module — Barrel Export
// ==========================================

export { app, auth, db } from './config';
export {
  firebaseSignIn,
  firebaseRegister,
  firebaseSignOut,
  fetchUserProfile,
  onAuthChange,
  type FirebaseAuthUser,
} from './auth';
export {
  getDocument,
  getCollection,
  createDocument,
  updateDocument,
  deleteDocument,
  getStudentsBySection,
  getStudentPerformance,
  getStudentAttendance,
  getTeachersByDepartment,
  getRecentPerformance,
} from './firestore';
