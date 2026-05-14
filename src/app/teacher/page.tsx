'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, BarChart3, AlertTriangle, BookOpen, TrendingUp, Award, Brain, ArrowUpRight } from 'lucide-react';
import { SubjectBarChart, PerformanceChart } from '@/components/Charts';
import { mockStudents } from '@/data/mockStudents';
import { mockTeachers } from '@/data/mockTeachers';
import { mockPerformance, weeklyPerformanceData } from '@/data/mockPerformance';
import { mockAIReports } from '@/lib/mockData';
import { getAuthUser } from '@/lib/auth';
import Link from 'next/link';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.4 } }),
};

export default function TeacherDashboard() {
  const user = typeof window !== 'undefined' ? getAuthUser() : null;
  const teacher = mockTeachers.find(t => t.id === user?.id) || mockTeachers[0];
  const sectionStudents = mockStudents.filter(s => teacher.assignedSections.includes(s.section));
  const topPerformers = [...sectionStudents].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 5);
  const atRisk = sectionStudents.filter(s => s.performanceScore < 70 || s.attendancePercentage < 75);
  const avgPerf = Math.round(sectionStudents.reduce((s, st) => s + st.performanceScore, 0) / sectionStudents.length);

  const subjectAvgs = teacher.assignedSubjects.map(sub => {
    const records = mockPerformance.filter(p => p.subject === sub);
    const avg = records.length > 0 ? Math.round(records.reduce((sum, r) => sum + r.marks, 0) / records.length) : 0;
    return { subject: sub.split(' ').map(w => w[0]).join(''), marks: avg, maxMarks: 100 };
  });

  const stats = [
    { label: 'Total Students', value: sectionStudents.length, icon: <Users size={22} />, color: '#6366f1' },
    { label: 'Avg Performance', value: `${avgPerf}%`, icon: <BarChart3 size={22} />, color: '#10b981' },
    { label: 'At-Risk', value: atRisk.length, icon: <AlertTriangle size={22} />, color: '#ef4444' },
    { label: 'Subjects', value: teacher.assignedSubjects.length, icon: <BookOpen size={22} />, color: '#8b5cf6' },
  ];

  return (
    <motion.div initial="hidden" animate="visible">
      <motion.div custom={0} variants={fadeUp} style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)' }}>Teacher Dashboard</h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>Welcome, {teacher.name} — Class overview</p>
      </motion.div>

      {/* Stats */}
      <motion.div custom={1} variants={fadeUp} className="grid-stats">
        {stats.map(stat => (
          <div key={stat.label} className="glass-card stat-card" style={{ padding: 20 }}>
            <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>{stat.icon}</div>
            <div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value" style={{ fontSize: 24 }}>{stat.value}</div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* AI Insight Banner */}
      <motion.div custom={2} variants={fadeUp} className="glass-card" style={{ marginTop: 24, padding: 24, borderLeft: '4px solid var(--accent)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
          <Brain size={24} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>AI Class Insight</h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {atRisk.length > 0
                ? `${atRisk.length} students are at risk. ${atRisk.map(s => s.name).join(', ')} need immediate attention. Machine Learning shows the lowest class average.`
                : 'All students are performing well! Consider introducing advanced topics.'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Charts */}
      <div className="grid-2" style={{ marginTop: 24 }}>
        <motion.div custom={3} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Subject Averages</h3>
          <p className="section-subtitle">Average marks across your subjects</p>
          <SubjectBarChart data={subjectAvgs} />
        </motion.div>
        <motion.div custom={4} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Class Performance Trend</h3>
          <p className="section-subtitle">Weekly overview</p>
          <PerformanceChart data={weeklyPerformanceData} />
        </motion.div>
      </div>

      {/* Top Performers + At-Risk */}
      <div className="grid-2" style={{ marginTop: 24 }}>
        <motion.div custom={5} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Award size={18} style={{ color: 'var(--success)' }} />
            <h3 className="section-title" style={{ marginBottom: 0 }}>Top Performers</h3>
          </div>
          {topPerformers.map((s, i) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < topPerformers.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: i === 0 ? '#FFD700' : 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: i === 0 ? 'white' : 'var(--text-secondary)' }}>{i + 1}</div>
              <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{s.name.split(' ').map(n => n[0]).join('')}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.studentUniqueId}</div>
              </div>
              <span className="badge badge-success">{s.performanceScore}%</span>
            </div>
          ))}
        </motion.div>

        <motion.div custom={6} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <AlertTriangle size={18} style={{ color: 'var(--danger)' }} />
            <h3 className="section-title" style={{ marginBottom: 0 }}>At-Risk Students</h3>
          </div>
          {atRisk.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 32 }}>No at-risk students! 🎉</p>
          ) : (
            atRisk.map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
                <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{s.name.split(' ').map(n => n[0]).join('')}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s.name}</div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
                    {s.weakSubjects.slice(0, 2).map(w => <span key={w} className="badge badge-danger" style={{ fontSize: 9 }}>{w}</span>)}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--danger)' }}>{s.performanceScore}%</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Att: {s.attendancePercentage}%</div>
                </div>
              </div>
            ))
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}