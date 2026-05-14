'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PerformanceChart, SubjectBarChart, PerformanceHeatmap, WeeklyProgressChart, AttendanceChart } from '@/components/Charts';
import { weeklyPerformanceData, mockAttendance } from '@/data/mockPerformance';
import { mockSubjectAnalysis, performanceHeatmapData } from '@/lib/mockData';

const subjects = ['Data Structures', 'Machine Learning', 'Database Systems', 'Web Development', 'Operating Systems'];

export default function TeacherAnalyticsPage() {
  const barData = mockSubjectAnalysis.map(s => ({ subject: s.subject.split(' ').map(w => w[0]).join(''), marks: s.score, maxMarks: 100 }));
  const allAtt = mockAttendance;
  const present = allAtt.filter(a => a.status === 'present').length;
  const absent = allAtt.filter(a => a.status === 'absent').length;
  const late = allAtt.filter(a => a.status === 'late').length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Class Analytics</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 28 }}>Comprehensive performance and attendance insights</p>

      <div className="grid-2">
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Performance Trend</h3>
          <p className="section-subtitle">Weekly class average</p>
          <PerformanceChart data={weeklyPerformanceData} />
        </div>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Attendance Distribution</h3>
          <p className="section-subtitle">Overall class attendance</p>
          <AttendanceChart present={present} absent={absent} late={late} />
        </div>
      </div>

      <div className="grid-2" style={{ marginTop: 24 }}>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Subject Averages</h3>
          <p className="section-subtitle">Class averages by subject</p>
          <SubjectBarChart data={barData} />
        </div>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Weekly Progress</h3>
          <p className="section-subtitle">Score, tasks & attendance</p>
          <WeeklyProgressChart data={weeklyPerformanceData} />
        </div>
      </div>

      <div className="glass-card" style={{ padding: 24, marginTop: 24 }}>
        <h3 className="section-title">Performance Heatmap</h3>
        <p className="section-subtitle">Daily performance by subject</p>
        <PerformanceHeatmap data={performanceHeatmapData} subjects={subjects} />
      </div>
    </motion.div>
  );
}
