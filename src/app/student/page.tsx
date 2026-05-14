'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, BookOpen, Award, Clock, Target, Brain,
  ArrowUpRight, Sparkles, Calendar, ChevronRight,
} from 'lucide-react';
import { PerformanceChart, AttendanceChart, SkillRadarChart, WeeklyProgressChart } from '@/components/Charts';
import { getAuthUser } from '@/lib/auth';
import { mockStudents } from '@/data/mockStudents';
import { mockAttendance, weeklyPerformanceData } from '@/data/mockPerformance';
import { mockSubjectAnalysis, mockAssignments, mockBadges } from '@/lib/mockData';
import Link from 'next/link';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.45 } }),
};

export default function StudentDashboard() {
  const [studentId, setStudentId] = useState('stu-001');

  useEffect(() => {
    const user = getAuthUser();
    if (user) setStudentId(user.id);
  }, []);

  const student = mockStudents.find(s => s.id === studentId) || mockStudents[0];
  const att = mockAttendance.filter(a => a.studentId === student.id);
  const present = att.filter(a => a.status === 'present').length;
  const absent = att.filter(a => a.status === 'absent').length;
  const late = att.filter(a => a.status === 'late').length;
  const subjectScores = mockSubjectAnalysis.map(s => ({ subject: s.subject, score: s.score }));
  const pendingAssignments = mockAssignments.filter(a => a.studentId === student.id && a.status === 'pending');
  const earnedBadges = mockBadges.filter(b => b.earned);

  const statCards = [
    { label: 'Performance', value: `${student.performanceScore}%`, icon: <Target size={22} />, color: '#6366f1', change: '+3.2%', up: true },
    { label: 'Attendance', value: `${student.attendancePercentage}%`, icon: <Clock size={22} />, color: '#10b981', change: '+1.5%', up: true },
    { label: 'Assignments', value: `${pendingAssignments.length} pending`, icon: <BookOpen size={22} />, color: '#f59e0b', change: '2 due soon', up: false },
    { label: 'Badges', value: `${earnedBadges.length}/${mockBadges.length}`, icon: <Award size={22} />, color: '#8b5cf6', change: 'Keep going!', up: true },
  ];

  return (
    <motion.div initial="hidden" animate="visible">
      {/* Header */}
      <motion.div custom={0} variants={fadeUp} style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)' }}>
          Welcome, {student.name.split(' ')[0]}! 👋
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
          Here&apos;s your learning overview for today
        </p>
      </motion.div>

      {/* Stat Cards */}
      <motion.div custom={1} variants={fadeUp} className="grid-stats">
        {statCards.map((stat) => (
          <div key={stat.label} className="glass-card stat-card" style={{ padding: 20 }}>
            <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>{stat.icon}</div>
            <div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value" style={{ fontSize: 24 }}>{stat.value}</div>
              <div className={`stat-change ${stat.up ? 'positive' : 'negative'}`}>
                {stat.up && <ArrowUpRight size={12} />}{stat.change}
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* AI Recommendation Banner */}
      <motion.div custom={2} variants={fadeUp} className="glass-card" style={{
        marginTop: 24, padding: 24, background: 'var(--gradient-card)',
        borderLeft: '4px solid var(--primary)',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Brain size={22} style={{ color: 'var(--primary)' }} />
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
              <Sparkles size={14} style={{ display: 'inline', marginRight: 6, color: 'var(--primary)' }} />AI Recommendation
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {student.weakSubjects.length > 0
                ? `Focus on ${student.weakSubjects.join(', ')} — your AI analysis shows a potential 12% improvement with consistent practice this week.`
                : 'Great performance across all subjects! Consider exploring advanced topics and competitive programming challenges.'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginTop: 24 }}>
        <motion.div custom={3} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Performance Trend</h3>
          <p className="section-subtitle">Weekly score progression</p>
          <PerformanceChart data={weeklyPerformanceData} />
        </motion.div>
        <motion.div custom={4} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Attendance</h3>
          <p className="section-subtitle">Semester breakdown</p>
          <AttendanceChart present={present} absent={absent} late={late} />
        </motion.div>
      </div>

      {/* Radar + Subject Analysis */}
      <div className="grid-2" style={{ marginTop: 24 }}>
        <motion.div custom={5} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Skill Radar</h3>
          <p className="section-subtitle">Subject-wise proficiency</p>
          <SkillRadarChart data={subjectScores} />
        </motion.div>
        <motion.div custom={6} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Subject Analysis</h3>
          <p className="section-subtitle">Detailed performance with trends</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8 }}>
            {mockSubjectAnalysis.map((sub) => (
              <div key={sub.subject}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{sub.subject}</span>
                  <span className={`badge ${sub.trend === 'up' ? 'badge-success' : 'badge-warning'}`}>
                    {sub.trend === 'up' ? '↑' : '→'} {sub.score}%
                  </span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: `${sub.score}%`, background: sub.score >= 90 ? 'var(--success)' : sub.score >= 80 ? 'var(--primary)' : 'var(--warning)' }} />
                </div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{sub.recommendation}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Assignments + Leaderboard Preview */}
      <div className="grid-2" style={{ marginTop: 24 }}>
        <motion.div custom={7} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <h3 className="section-title">Upcoming Assignments</h3>
              <p className="section-subtitle">Due this week</p>
            </div>
            <Link href="/student/assignments" style={{ fontSize: 13, color: 'var(--primary)', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
              View All <ChevronRight size={14} />
            </Link>
          </div>
          {mockAssignments.filter(a => a.studentId === student.id).slice(0, 4).map(a => (
            <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: a.status === 'graded' ? 'rgba(16,185,129,0.1)' : a.status === 'submitted' ? 'rgba(59,130,246,0.1)' : 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Calendar size={16} style={{ color: a.status === 'graded' ? 'var(--success)' : a.status === 'submitted' ? 'var(--info)' : 'var(--warning)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{a.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.subject} • Due {a.dueDate}</div>
              </div>
              <span className={`badge ${a.status === 'graded' ? 'badge-success' : a.status === 'submitted' ? 'badge-info' : 'badge-warning'}`}>
                {a.status === 'graded' ? `${a.grade}/${a.maxGrade}` : a.status}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div custom={8} variants={fadeUp} className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <h3 className="section-title">Leaderboard</h3>
              <p className="section-subtitle">Section {student.section} rankings</p>
            </div>
            <Link href="/student/leaderboard" style={{ fontSize: 13, color: 'var(--primary)', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
              Full Board <ChevronRight size={14} />
            </Link>
          </div>
          {[...mockStudents].filter(s => s.section === student.section).sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 5).map((s, i) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 4 ? '1px solid var(--border-color)' : 'none' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: i === 0 ? 'var(--warning)' : i === 1 ? '#94a3b8' : i === 2 ? '#cd7f32' : 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: i < 3 ? 'white' : 'var(--text-secondary)' }}>
                {i + 1}
              </div>
              <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>
                {s.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: s.id === student.id ? 'var(--primary)' : 'var(--text-primary)' }}>{s.name} {s.id === student.id && '(You)'}</div>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{s.performanceScore}%</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Weekly Progress Chart */}
      <motion.div custom={9} variants={fadeUp} className="glass-card" style={{ padding: 24, marginTop: 24 }}>
        <h3 className="section-title">Weekly Progress</h3>
        <p className="section-subtitle">Score, tasks completed, and attendance over time</p>
        <WeeklyProgressChart data={weeklyPerformanceData} />
      </motion.div>
    </motion.div>
  );
}