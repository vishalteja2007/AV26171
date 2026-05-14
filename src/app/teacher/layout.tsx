'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import ChatBot from '@/components/ChatBot';
import { getAuthUser } from '@/lib/auth';

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [userName, setUserName] = useState('Teacher');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const user = getAuthUser();
    if (!user || user.role !== 'teacher') {
      router.push('/auth/login');
      return;
    }
    setUserName(user.name);
  }, [router]);

  if (!mounted) return null;

  return (
    <div className="dashboard-layout">
      <Sidebar role="teacher" userName={userName} />
      <main className="dashboard-main">
        <div className="dashboard-content">
          {children}
        </div>
      </main>
      <ChatBot role="teacher" />
    </div>
  );
}
