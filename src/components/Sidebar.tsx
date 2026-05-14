'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, BookOpen, TrendingUp, MessageSquare,
  Award, Settings, LogOut, ChevronLeft, ChevronRight,
  Users, BarChart3, Brain, GraduationCap, Menu, X
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { logout } from '@/lib/auth';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  role: 'student' | 'teacher';
  userName: string;
}

const studentNav: NavItem[] = [
  { label: 'Dashboard', href: '/student', icon: <LayoutDashboard size={20} /> },
  { label: 'Performance', href: '/student/performance', icon: <TrendingUp size={20} /> },
  { label: 'Learning Path', href: '/student/learning', icon: <BookOpen size={20} /> },
  { label: 'AI Assistant', href: '/ai-chat', icon: <Brain size={20} /> },
  { label: 'Leaderboard', href: '/student/leaderboard', icon: <Award size={20} /> },
];

const teacherNav: NavItem[] = [
  { label: 'Dashboard', href: '/teacher', icon: <LayoutDashboard size={20} /> },
  { label: 'Students', href: '/teacher/students', icon: <Users size={20} /> },
  { label: 'Analytics', href: '/teacher/analytics', icon: <BarChart3 size={20} /> },
  { label: 'AI Insights', href: '/ai-chat', icon: <Brain size={20} /> },
];

export default function Sidebar({ role, userName }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = role === 'student' ? studentNav : teacherNav;
  const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase();

  const handleLogout = () => {
    logout();
    window.location.href = '/auth/login';
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="btn-icon btn-ghost"
        onClick={() => setMobileOpen(true)}
        style={{
          position: 'fixed',
          top: 20,
          left: 20,
          zIndex: 50,
          display: 'none',
          background: 'var(--bg-card)',
          borderRadius: 10,
          width: 44,
          height: 44,
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid var(--border-color)',
        }}
        id="mobile-menu-toggle"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 45,
            display: 'none',
          }}
          className="mobile-overlay"
        />
      )}

      <aside
        className={`dashboard-sidebar glass-sidebar ${mobileOpen ? 'open' : ''}`}
        style={{
          width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
          display: 'flex',
          flexDirection: 'column',
          padding: collapsed ? '20px 12px' : '20px',
          overflow: 'hidden',
        }}
      >
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 32,
          paddingBottom: 20,
          borderBottom: '1px solid var(--border-color)',
        }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: 'var(--gradient-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <GraduationCap size={22} color="white" />
          </div>
          {!collapsed && (
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>
                AdaptLearn
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>
                AI Learning Platform
              </div>
            </div>
          )}
          <button
            className="btn-icon btn-ghost"
            onClick={() => {
              if (mobileOpen) setMobileOpen(false);
              else setCollapsed(!collapsed);
            }}
            style={{
              marginLeft: 'auto',
              width: 32,
              height: 32,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileOpen ? <X size={16} /> : collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: collapsed ? '12px' : '12px 16px',
                  borderRadius: 10,
                  textDecoration: 'none',
                  color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                  background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: 14,
                  transition: 'all 200ms ease',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                }}
              >
                <span style={{ flexShrink: 0 }}>{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}>
          <div style={{ display: 'flex', justifyContent: collapsed ? 'center' : 'flex-start' }}>
            <ThemeToggle />
          </div>

          {/* User info */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 8px',
            justifyContent: collapsed ? 'center' : 'flex-start',
          }}>
            <div className="avatar" style={{ width: 36, height: 36, fontSize: 14 }}>
              {initials}
            </div>
            {!collapsed && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="truncate" style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                  {userName}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                  {role}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="btn-ghost"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: collapsed ? '12px' : '12px 16px',
              borderRadius: 10,
              color: 'var(--danger)',
              fontSize: 14,
              fontWeight: 500,
              justifyContent: collapsed ? 'center' : 'flex-start',
              width: '100%',
              border: 'none',
              cursor: 'pointer',
              background: 'transparent',
            }}
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <style jsx>{`
        @media (max-width: 1024px) {
          #mobile-menu-toggle {
            display: flex !important;
          }
          .mobile-overlay {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}
