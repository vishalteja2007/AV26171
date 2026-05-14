'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, BookOpen, TrendingUp, AlertTriangle, Award, BarChart3, Target } from 'lucide-react';
import { Card, ProgressBar, Badge, Navbar } from '@/components/ui';
import { PerformanceChart, SubjectBarChart } from '@/components/Charts';
import { mockStudents } from '@/data/mockStudents';
import { mockTeachers } from '@/data/mockTeachers';
import { mockDashboardStats, weeklyPerformanceData } from '@/data/mockPerformance';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AdminDashboardPage() {
  const stats = mockDashboardStats;
  const topStudents = [...mockStudents].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 5);
  const atRisk = mockStudents.filter(s => s.performanceScore < 70);

  const statCards = [
    { label: 'Total Students', value: stats.totalStudents, icon: <Users size={22} />, color: '#6366f1', change: '+24 this month' },
    { label: 'Total Teachers', value: stats.totalTeachers, icon: <GraduationCap size={22} />, color: '#10b981', change: '+3 this month' },
    { label: 'Avg Performance', value: `${stats.averagePerformance}%`, icon: <BarChart3 size={22} />, color: '#06b6d4', change: '+2.1%' },
    { label: 'Avg Attendance', value: `${stats.averageAttendance}%`, icon: <Target size={22} />, color: '#8b5cf6', change: '+1.3%' },
    { label: 'Top Performers', value: stats.topPerformers, icon: <Award size={22} />, color: '#f59e0b', change: '17% of total' },
    { label: 'At-Risk Students', value: stats.atRiskStudents, icon: <AlertTriangle size={22} />, color: '#ef4444', change: 'Needs attention' },
  ];

  // Department breakdown
  const deptData = [
    { subject: 'Computer Science', marks: 82, maxMarks: 100 },
    { subject: 'Electronics', marks: 76, maxMarks: 100 },
    { subject: 'Mechanical', marks: 71, maxMarks: 100 },
    { subject: 'Civil', marks: 74, maxMarks: 100 },
  ];

  return (
    <>
      <Navbar title="Admin Dashboard" subtitle="Institution-wide overview and analytics" />
      <motion.div className="dashboard-content" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.06 } } }}>
        {/* Stat Grid */}
        <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {statCards.map(stat => (
            <Card key={stat.label} hoverable padding={0}>
              <div className="stat-card" style={{ padding: 20 }}>
                <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color, width: 44, height: 44 }}>
                  {stat.icon}
                </div>
                <div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-value" style={{ fontSize: 24 }}>{stat.value}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{stat.change}</div>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>

        {/* Charts */}
        <motion.div className="grid-2" style={{ marginTop: 24 }} variants={fadeUp}>
          <Card>
            <h3 className="section-title">Institution Performance Trend</h3>
            <p className="section-subtitle">Weekly average across all departments</p>
            <PerformanceChart data={weeklyPerformanceData} />
          </Card>
          <Card>
            <h3 className="section-title">Department Comparison</h3>
            <p className="section-subtitle">Average scores by department</p>
            <SubjectBarChart data={deptData} />
          </Card>
        </motion.div>

        {/* Overview Tables */}
        <motion.div className="grid-2" style={{ marginTop: 24 }} variants={fadeUp}>
          <Card>
            <h3 className="section-title">Top Students</h3>
            <p className="section-subtitle">Across all departments</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
              {topStudents.map((s, i) => (
                <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: i < topStudents.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: i === 0 ? 'var(--warning)' : 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: i === 0 ? 'white' : 'var(--text-secondary)' }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.department} • Section {s.section}</div>
                  </div>
                  <Badge variant="success">{s.performanceScore}%</Badge>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="section-title">Faculty Overview</h3>
            <p className="section-subtitle">Teacher assignments</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
              {mockTeachers.map(t => (
                <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div className="avatar" style={{ width: 36, height: 36, fontSize: 13 }}>
                    {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {t.assignedSubjects.join(', ')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {t.assignedSections.map(sec => (
                      <Badge key={sec} variant="primary">Sec {sec}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Improvement Rate */}
        <motion.div variants={fadeUp} style={{ marginTop: 24 }}>
          <Card variant="gradient">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <TrendingUp size={26} style={{ color: 'var(--success)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                  Overall Improvement Rate: <span style={{ color: 'var(--success)' }}>{stats.improvementRate}%</span>
                </h4>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {stats.atRiskStudents} students need additional support. {stats.topPerformers} students are excelling.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </>
  );
}
