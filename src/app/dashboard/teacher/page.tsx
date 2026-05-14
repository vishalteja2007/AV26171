'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BarChart3, AlertTriangle, TrendingUp, Award, BookOpen } from 'lucide-react';
import { Card, Badge, ProgressBar, Navbar } from '@/components/ui';
import { SubjectBarChart, PerformanceChart } from '@/components/Charts';
import { getAuthUser } from '@/services/authService';
import { mockStudents } from '@/data/mockStudents';
import { mockTeachers } from '@/data/mockTeachers';
import { mockPerformance, weeklyPerformanceData, mockDashboardStats } from '@/data/mockPerformance';
import { Teacher } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function TeacherDashboardPage() {
  const [teacher, setTeacher] = useState<Teacher | null>(null);

  useEffect(() => {
    const user = getAuthUser();
    if (user) {
      const t = mockTeachers.find(t => t.id === user.id);
      if (t) setTeacher(t);
    }
  }, []);

  if (!teacher) return null;

  const sectionStudents = mockStudents.filter(s =>
    teacher.assignedSections.includes(s.section)
  );
  const topPerformers = [...sectionStudents].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 5);
  const atRisk = sectionStudents.filter(s => s.performanceScore < 70 || s.attendancePercentage < 75);

  // Subject averages
  const subjectAvgs = teacher.assignedSubjects.map(sub => {
    const records = mockPerformance.filter(p => p.subject === sub);
    const avg = records.length > 0
      ? Math.round(records.reduce((sum, r) => sum + r.marks, 0) / records.length)
      : 0;
    return { subject: sub, marks: avg, maxMarks: 100 };
  });

  const stats = [
    { label: 'My Students', value: sectionStudents.length, icon: <Users size={22} />, color: '#6366f1' },
    { label: 'Avg Performance', value: `${Math.round(sectionStudents.reduce((s, st) => s + st.performanceScore, 0) / sectionStudents.length)}%`, icon: <BarChart3 size={22} />, color: '#10b981' },
    { label: 'At-Risk Students', value: atRisk.length, icon: <AlertTriangle size={22} />, color: '#ef4444' },
    { label: 'Subjects', value: teacher.assignedSubjects.length, icon: <BookOpen size={22} />, color: '#8b5cf6' },
  ];

  return (
    <>
      <Navbar title={`Hello, ${teacher.name.split(' ').slice(-1)[0]}!`} subtitle="Teacher Dashboard — Class Overview" />
      <motion.div className="dashboard-content" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
        {/* Stat Cards */}
        <motion.div className="grid-stats" variants={fadeUp}>
          {stats.map(stat => (
            <Card key={stat.label} hoverable padding={0}>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>{stat.icon}</div>
                <div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-value">{stat.value}</div>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>

        {/* Charts */}
        <motion.div className="grid-2" style={{ marginTop: 24 }} variants={fadeUp}>
          <Card>
            <h3 className="section-title">Subject Averages</h3>
            <p className="section-subtitle">Average marks by subject</p>
            <SubjectBarChart data={subjectAvgs} />
          </Card>
          <Card>
            <h3 className="section-title">Class Trend</h3>
            <p className="section-subtitle">Weekly performance overview</p>
            <PerformanceChart data={weeklyPerformanceData} />
          </Card>
        </motion.div>

        {/* Students Tables */}
        <motion.div className="grid-2" style={{ marginTop: 24 }} variants={fadeUp}>
          {/* Top Performers */}
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Award size={18} style={{ color: 'var(--success)' }} />
              <h3 className="section-title" style={{ marginBottom: 0 }}>Top Performers</h3>
            </div>
            <table className="data-table">
              <thead>
                <tr><th>Student</th><th>Score</th><th>Trend</th></tr>
              </thead>
              <tbody>
                {topPerformers.map((s, i) => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>
                          {s.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.studentUniqueId}</div>
                        </div>
                      </div>
                    </td>
                    <td><Badge variant="success">{s.performanceScore}%</Badge></td>
                    <td>
                      <TrendingUp size={14} style={{ color: 'var(--success)' }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* At-Risk */}
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <AlertTriangle size={18} style={{ color: 'var(--danger)' }} />
              <h3 className="section-title" style={{ marginBottom: 0 }}>At-Risk Students</h3>
            </div>
            {atRisk.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: 14, textAlign: 'center', padding: 32 }}>
                No at-risk students! 🎉
              </p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr><th>Student</th><th>Score</th><th>Attendance</th><th>Weak Areas</th></tr>
                </thead>
                <tbody>
                  {atRisk.map(s => (
                    <tr key={s.id}>
                      <td style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</td>
                      <td><Badge variant="danger">{s.performanceScore}%</Badge></td>
                      <td><Badge variant={s.attendancePercentage < 75 ? 'warning' : 'info'}>{s.attendancePercentage}%</Badge></td>
                      <td>
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          {s.weakSubjects.slice(0, 2).map(w => (
                            <Badge key={w} variant="danger" style={{ fontSize: 10 }}>{w}</Badge>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>
        </motion.div>
      </motion.div>
    </>
  );
}
