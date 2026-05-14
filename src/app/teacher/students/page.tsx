'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { mockStudents } from '@/data/mockStudents';
import { TrendingUp, TrendingDown, Minus, Search } from 'lucide-react';

export default function TeacherStudentsPage() {
  const sorted = [...mockStudents].sort((a, b) => b.performanceScore - a.performanceScore);
  const trendIcon = (t: string) => t === 'up' ? <TrendingUp size={14} style={{ color: 'var(--success)' }} /> : t === 'down' ? <TrendingDown size={14} style={{ color: 'var(--danger)' }} /> : <Minus size={14} style={{ color: 'var(--warning)' }} />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>All Students</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 28 }}>Manage and monitor student performance</p>

      <div className="glass-card" style={{ padding: 24 }}>
        <table className="data-table" style={{ width: '100%' }}>
          <thead>
            <tr><th>Student</th><th>ID</th><th>Section</th><th>Performance</th><th>Attendance</th><th>Weak Areas</th><th>Trend</th></tr>
          </thead>
          <tbody>
            {sorted.map(s => (
              <tr key={s.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{s.name.split(' ').map(n => n[0]).join('')}</div>
                    <span style={{ fontWeight: 600 }}>{s.name}</span>
                  </div>
                </td>
                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.studentUniqueId}</td>
                <td><span className="badge badge-primary">Sec {s.section}</span></td>
                <td><span style={{ fontWeight: 700, color: s.performanceScore >= 80 ? 'var(--success)' : s.performanceScore >= 60 ? 'var(--warning)' : 'var(--danger)' }}>{s.performanceScore}%</span></td>
                <td>{s.attendancePercentage}%</td>
                <td>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {s.weakSubjects.length > 0 ? s.weakSubjects.slice(0, 2).map(w => <span key={w} className="badge badge-danger" style={{ fontSize: 9 }}>{w}</span>) : <span className="badge badge-success" style={{ fontSize: 9 }}>None</span>}
                  </div>
                </td>
                <td>{trendIcon(s.improvementTrend)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
