'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, TrendingDown, BookOpen, Award, Clock,
  Target, ChevronRight, ArrowUpRight, Minus,
} from 'lucide-react';
import { Card, ProgressBar, Badge, Navbar } from '@/components/ui';
import { PerformanceChart, AttendanceChart, SkillRadarChart } from '@/components/Charts';
import { getAuthUser } from '@/services/authService';
import { getStudentById, calculateAttendanceRate, getStudentPerformance } from '@/services/studentService';
import { weeklyPerformanceData } from '@/data/mockPerformance';
import { mockSubjectAnalysis, mockAssignments, mockBadges } from '@/lib/mockData';
import { Student } from '@/types';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function StudentDashboardPage() {
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    const user = getAuthUser();
    if (user) {
      const s = getStudentById(user.id);
      if (s) setStudent(s);
    }
  }, []);

  if (!student) return null;

  const attendance = calculateAttendanceRate(student.id);
  const performances = getStudentPerformance(student.id);
  const subjectScores = mockSubjectAnalysis.map(s => ({ subject: s.subject, score: s.score }));
  const pendingAssignments = mockAssignments.filter(a => a.status === 'pending');
  const earnedBadges = mockBadges.filter(b => b.earned);

  const TrendIcon = student.improvementTrend === 'up' ? TrendingUp :
    student.improvementTrend === 'down' ? TrendingDown : Minus;
  const trendColor = student.improvementTrend === 'up' ? 'var(--success)' :
    student.improvementTrend === 'down' ? 'var(--danger)' : 'var(--warning)';

  const statCards = [
    { label: 'Performance Score', value: `${student.performanceScore}%`, icon: <Target size={22} />, color: '#6366f1', change: '+3.2%', positive: true },
    { label: 'Attendance', value: `${student.attendancePercentage}%`, icon: <Clock size={22} />, color: '#10b981', change: '+1.5%', positive: true },
    { label: 'Assignments', value: `${pendingAssignments.length} pending`, icon: <BookOpen size={22} />, color: '#f59e0b', change: '2 due soon', positive: false },
    { label: 'Badges Earned', value: earnedBadges.length.toString(), icon: <Award size={22} />, color: '#8b5cf6', change: `of ${mockBadges.length}`, positive: true },
  ];

  return (
    <>
      <Navbar title={`Welcome back, ${student.name.split(' ')[0]}!`} subtitle="Here's your learning overview" />
      <motion.div
        className="dashboard-content"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {/* Stat Cards */}
        <motion.div className="grid-stats" variants={fadeUp}>
          {statCards.map((stat) => (
            <Card key={stat.label} hoverable padding={0}>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                  {stat.icon}
                </div>
                <div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-value">{stat.value}</div>
                  <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                    {stat.positive ? <ArrowUpRight size={12} /> : null}
                    {stat.change}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>

        {/* Charts Row */}
        <motion.div className="grid-2" style={{ marginTop: 24 }} variants={fadeUp}>
          <Card>
            <div style={{ marginBottom: 16 }}>
              <h3 className="section-title">Performance Trend</h3>
              <p className="section-subtitle">Weekly score progression</p>
            </div>
            <PerformanceChart data={weeklyPerformanceData} />
          </Card>
          <Card>
            <div style={{ marginBottom: 16 }}>
              <h3 className="section-title">Attendance Overview</h3>
              <p className="section-subtitle">This semester breakdown</p>
            </div>
            <AttendanceChart present={attendance.present} absent={attendance.absent} late={attendance.late} />
          </Card>
        </motion.div>

        {/* Skill Radar + Weak Subjects */}
        <motion.div className="grid-2" style={{ marginTop: 24 }} variants={fadeUp}>
          <Card>
            <div style={{ marginBottom: 16 }}>
              <h3 className="section-title">Skill Radar</h3>
              <p className="section-subtitle">Subject-wise proficiency</p>
            </div>
            <SkillRadarChart data={subjectScores} />
          </Card>
          <Card>
            <div style={{ marginBottom: 16 }}>
              <h3 className="section-title">Subject Analysis</h3>
              <p className="section-subtitle">Detailed breakdown with trends</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {mockSubjectAnalysis.map((sub) => (
                <div key={sub.subject}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{sub.subject}</span>
                    <Badge variant={sub.trend === 'up' ? 'success' : sub.trend === 'down' ? 'danger' : 'warning'}>
                      {sub.trend === 'up' ? '↑' : sub.trend === 'down' ? '↓' : '→'} {sub.score}%
                    </Badge>
                  </div>
                  <ProgressBar value={sub.score} showValue={false} height={6} />
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{sub.recommendation}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Improvement Trend Banner */}
        <motion.div variants={fadeUp} style={{ marginTop: 24 }}>
          <Card variant="gradient" padding={20}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${trendColor}20`, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <TrendIcon size={24} style={{ color: trendColor }} />
              </div>
              <div>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                  Improvement Trend: <span style={{ color: trendColor, textTransform: 'capitalize' }}>{student.improvementTrend}</span>
                </h4>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {student.improvementTrend === 'up'
                    ? 'Great job! Your scores are consistently improving.'
                    : student.improvementTrend === 'down'
                    ? 'Attention needed — consider focusing on weak areas.'
                    : 'Stable performance. Push for the next level!'}
                </p>
              </div>
              {student.weakSubjects.length > 0 && (
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {student.weakSubjects.map(s => (
                    <Badge key={s} variant="danger">{s}</Badge>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </>
  );
}
