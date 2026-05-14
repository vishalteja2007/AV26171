'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  GraduationCap, Brain, TrendingUp, Users, BarChart3,
  Shield, Sparkles, BookOpen, Award, ArrowRight,
  ChevronRight, Zap, Target, LineChart
} from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const features = [
  {
    icon: <Brain size={24} />,
    title: 'AI-Powered Analytics',
    desc: 'Intelligent performance analysis with personalized recommendations and adaptive learning paths.',
    color: '#6366f1',
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Real-Time Tracking',
    desc: 'Monitor student progress with live dashboards, heatmaps, and predictive insights.',
    color: '#06b6d4',
  },
  {
    icon: <Users size={24} />,
    title: 'Mentor Connect',
    desc: 'Bridge the gap between students and mentors with intelligent matching and communication.',
    color: '#8b5cf6',
  },
  {
    icon: <Target size={24} />,
    title: 'Adaptive Learning',
    desc: 'Content difficulty adjusts automatically based on individual student performance levels.',
    color: '#10b981',
  },
  {
    icon: <Award size={24} />,
    title: 'Gamification',
    desc: 'Leaderboards, badges, and achievements to keep students engaged and motivated.',
    color: '#f59e0b',
  },
  {
    icon: <Shield size={24} />,
    title: 'Secure Platform',
    desc: 'Enterprise-grade security with college-level isolation and JWT authentication.',
    color: '#ec4899',
  },
];

const stats = [
  { value: '10K+', label: 'Active Students' },
  { value: '500+', label: 'Educators' },
  { value: '95%', label: 'Satisfaction Rate' },
  { value: '40%', label: 'Performance Boost' },
];

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', overflow: 'hidden' }}>
      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backdropFilter: 'blur(20px)',
          background: 'rgba(10, 15, 30, 0.6)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: 'var(--gradient-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <GraduationCap size={20} color="white" />
          </div>
          <span style={{ fontSize: 18, fontWeight: 800, color: 'white' }}>AdaptLearn</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ThemeToggle />
          <Link href="/auth/login" className="btn btn-secondary btn-sm" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
            Sign In
          </Link>
          <Link href="/auth/college-register" className="btn btn-primary btn-sm">
            Get Started
          </Link>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="bg-gradient-hero" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 32px 80px',
        position: 'relative',
      }}>
        {/* Decorative elements */}
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          right: '15%',
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />

        <div style={{
          maxWidth: 900,
          textAlign: 'center',
          position: 'relative',
          zIndex: 10,
        }}>
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 20px',
              borderRadius: 30,
              background: 'rgba(99, 102, 241, 0.15)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              marginBottom: 28,
              fontSize: 13,
              fontWeight: 600,
              color: '#818cf8',
            }}
          >
            <Sparkles size={14} />
            AI-Powered Education Platform
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 900,
              lineHeight: 1.1,
              color: 'white',
              marginBottom: 24,
              letterSpacing: '-0.02em',
            }}
          >
            Transforming Student Learning with{' '}
            <span style={{
              background: 'linear-gradient(135deg, #6366f1, #06b6d4, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% 200%',
              animation: 'gradient-shift 4s ease infinite',
            }}>
              AI-Powered Adaptive Education
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontSize: 'clamp(16px, 2vw, 20px)',
              color: 'rgba(255,255,255,0.6)',
              maxWidth: 650,
              margin: '0 auto 40px',
              lineHeight: 1.7,
            }}
          >
            Personalized learning paths, mentor insights, and intelligent academic growth tracking — all powered by cutting-edge AI technology.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link href="/auth/college-register" className="btn btn-primary btn-lg" style={{ fontSize: 16 }}>
              Get Started <ArrowRight size={18} />
            </Link>
            <Link href="/auth/login" className="btn btn-secondary btn-lg" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.2)', fontSize: 16 }}>
              Student Login
            </Link>
            <Link href="/auth/login" className="btn btn-secondary btn-lg" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.2)', fontSize: 16 }}>
              Teacher Login
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 48,
              marginTop: 80,
              flexWrap: 'wrap',
            }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div style={{ fontSize: 32, fontWeight: 800, color: 'white' }}>{s.value}</div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '100px 32px',
        maxWidth: 1200,
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            borderRadius: 20,
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--primary)',
            marginBottom: 16,
          }}>
            <Zap size={14} />
            Powerful Features
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 3.5vw, 44px)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            marginBottom: 16,
          }}>
            Everything You Need for{' '}
            <span style={{ color: 'var(--primary)' }}>Smart Education</span>
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto' }}>
            A comprehensive platform that brings together AI, analytics, and adaptive learning.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 24,
        }}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card"
              style={{ padding: 32, cursor: 'default' }}
            >
              <div style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: `${f.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: f.color,
                marginBottom: 20,
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section style={{
        padding: '80px 32px',
        background: 'var(--bg-tertiary)',
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 16 }}>
              How It Works
            </h2>
            <p style={{ fontSize: 17, color: 'var(--text-secondary)' }}>
              Three simple steps to transform your educational experience
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
            {[
              { step: '01', icon: <Shield size={28} />, title: 'Register Your College', desc: 'Set up your institution with a unique ID. Add departments, sections, and configure the platform.' },
              { step: '02', icon: <Users size={28} />, title: 'Onboard Users', desc: 'Students and teachers register with their credentials. Data syncs automatically across dashboards.' },
              { step: '03', icon: <LineChart size={28} />, title: 'AI Takes Over', desc: 'Our AI analyzes performance, generates insights, and creates personalized learning paths.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                style={{ textAlign: 'center', padding: 32 }}
              >
                <div style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  background: 'var(--gradient-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  margin: '0 auto 20px',
                  fontSize: 24,
                }}>
                  {item.icon}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.05em' }}>
                  STEP {item.step}
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '100px 32px' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            maxWidth: 800,
            margin: '0 auto',
            textAlign: 'center',
            padding: '64px 48px',
            borderRadius: 24,
            background: 'var(--gradient-primary)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute',
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: -30,
            left: -30,
            width: 150,
            height: 150,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }} />

          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 800, color: 'white', marginBottom: 16, position: 'relative', zIndex: 1 }}>
            Ready to Transform Education?
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.8)', marginBottom: 32, maxWidth: 500, margin: '0 auto 32px', position: 'relative', zIndex: 1 }}>
            Join thousands of institutions already using AdaptLearn to deliver personalized, AI-powered education.
          </p>
          <Link
            href="/auth/college-register"
            className="btn btn-lg"
            style={{
              background: 'white',
              color: '#4f46e5',
              fontWeight: 700,
              fontSize: 16,
              position: 'relative',
              zIndex: 1,
            }}
          >
            Start Free Trial <ChevronRight size={18} />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '40px 32px',
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'var(--gradient-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <GraduationCap size={18} color="white" />
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>AdaptLearn</span>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          © 2024 AdaptLearn. AI-Powered Adaptive Learning System. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
