// ==========================================
// Authentication Utilities (localStorage-based)
// ==========================================
// This file wraps the new services/authService for
// backward compatibility with existing imports.

export {
  login,
  logout,
  getAuthUser,
  isAuthenticated,
  requireRole,
} from '@/services/authService';
