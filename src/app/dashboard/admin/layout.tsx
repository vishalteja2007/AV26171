'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/hooks/useAuth';

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth('admin');

  if (loading || !user) return null;

  return (
    <div className="dashboard-layout">
      <Sidebar role="teacher" userName={user.name} />
      <main className="dashboard-main">
        {children}
      </main>
    </div>
  );
}
