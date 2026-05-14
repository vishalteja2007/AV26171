'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import ChatBot from '@/components/ChatBot';
import { useAuth } from '@/hooks/useAuth';

export default function StudentDashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth('student');

  if (loading || !user) return null;

  return (
    <div className="dashboard-layout">
      <Sidebar role="student" userName={user.name} />
      <main className="dashboard-main">
        {children}
      </main>
      <ChatBot role="student" />
    </div>
  );
}
