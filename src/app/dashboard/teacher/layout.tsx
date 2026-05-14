'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import ChatBot from '@/components/ChatBot';
import { useAuth } from '@/hooks/useAuth';

export default function TeacherDashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth('teacher');

  if (loading || !user) return null;

  return (
    <div className="dashboard-layout">
      <Sidebar role="teacher" userName={user.name} />
      <main className="dashboard-main">
        {children}
      </main>
      <ChatBot role="teacher" />
    </div>
  );
}
