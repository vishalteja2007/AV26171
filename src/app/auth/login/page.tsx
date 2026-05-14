'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Lock, User, Eye, EyeOff, ArrowRight, Users, BookOpen } from 'lucide-react';
import { login } from '@/lib/auth';
import { UserRole } from '@/lib/types';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(r => setTimeout(r, 800));

    const user = login(email, password, role);
    if (user) {
      if (role === 'student') router.push('/student');
      else if (role === 'teacher') router.push('/teacher');
      else if (role === 'admin') router.push('/admin');
    } else {
      setError('Invalid email or password. Please try again.');
    }
    setLoading(false);
  };

  const demoLogin = (demoRole: UserRole) => {
    if (demoRole === 'student') {
      setEmail('arjun@student.vit.ac.in');
      setPassword('student123');
      setRole('student');
    } else if (demoRole === 'teacher') {
      setEmail('anita@vit.ac.in');
      setPassword('teacher123');
      setRole('teacher');
    } else {
      setEmail('admin@vit.ac.in');
      setPassword('admin123');
      setRole('admin');
    }
  };

  const roles = [
    { key: 'student' as UserRole, label: 'Student', icon: <BookOpen size={18} /> },
    { key: 'teacher' as UserRole, label: 'Teacher', icon: <Users size={18} /> },
    { key: 'admin' as UserRole, label: 'Admin', icon: <User size={18} /> },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      background: 'var(--bg-primary)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '-10%',
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: 460,
          padding: 40,
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: 'var(--gradient-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}>
            <GraduationCap size={26} color="white" />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>
            Welcome Back
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
            Sign in to your AdaptLearn account
          </p>
        </div>

        {/* Role Selector */}
        <div style={{
          display: 'flex',
          gap: 8,
          marginBottom: 28,
          padding: 4,
          background: 'var(--bg-tertiary)',
          borderRadius: 12,
        }}>
          {roles.map((r) => (
            <button
              key={r.key}
              onClick={() => setRole(r.key)}
              style={{
                flex: 1,
                padding: '10px 0',
                borderRadius: 8,
                border: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                transition: 'all 200ms ease',
                background: role === r.key ? 'var(--bg-secondary)' : 'transparent',
                color: role === r.key ? 'var(--primary)' : 'var(--text-muted)',
                boxShadow: role === r.key ? '0 2px 8px var(--shadow-color)' : 'none',
                fontFamily: 'inherit',
              }}
            >
              {r.icon}
              {r.label}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="email"
                className="input-field"
                style={{ paddingLeft: 42 }}
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type={showPassword ? 'text' : 'password'}
                className="input-field"
                style={{ paddingLeft: 42, paddingRight: 42 }}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div style={{
              padding: '10px 14px',
              borderRadius: 8,
              background: 'rgba(239, 68, 68, 0.1)',
              color: 'var(--danger)',
              fontSize: 13,
              marginBottom: 16,
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={loading}
            style={{ width: '100%', marginBottom: 16, opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Signing in...' : 'Sign In'} <ArrowRight size={18} />
          </button>
        </form>

        {/* Demo logins */}
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 12 }}>
            Quick Demo Access
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => demoLogin('student')} className="btn btn-secondary btn-sm" style={{ flex: 1, fontSize: 12 }}>
              Demo Student
            </button>
            <button onClick={() => demoLogin('teacher')} className="btn btn-secondary btn-sm" style={{ flex: 1, fontSize: 12 }}>
              Demo Teacher
            </button>
          </div>
        </div>

        {/* Links */}
        <div style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'var(--text-secondary)' }}>
          Don&apos;t have an account?{' '}
          <Link href="/auth/student-register" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
            Register here
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
