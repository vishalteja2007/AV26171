// ==========================================
// useAuth Hook — Client-side Auth State
// ==========================================

'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AuthUser, UserRole } from '@/types';
import { getAuthUser, login, logout } from '@/services/authService';

export function useAuth(requiredRole?: UserRole) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getAuthUser();
    if (requiredRole && (!currentUser || currentUser.role !== requiredRole)) {
      router.push('/auth/login');
      return;
    }
    setUser(currentUser);
    setLoading(false);
  }, [requiredRole, router]);

  const signIn = useCallback(
    (email: string, password: string, role: UserRole) => {
      const result = login(email, password, role);
      if (result) setUser(result);
      return result;
    },
    []
  );

  const signOut = useCallback(() => {
    logout();
    setUser(null);
    router.push('/auth/login');
  }, [router]);

  return { user, loading, signIn, signOut };
}
