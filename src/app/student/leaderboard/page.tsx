'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { mockStudents } from '@/data/mockStudents';
import { Trophy, Medal, TrendingUp, TrendingDown, Minus, Crown } from 'lucide-react';

export default function LeaderboardPage() {
  const sorted = [...mockStudents].sort((a, b) => b.performanceScore - a.performanceScore);

  const trendIcon = (t: string) => t === 'up' ? <TrendingUp size={14} style={{ color: 'var(--success)' }} /> : t === 'down' ? <TrendingDown size={14} style={{ color: 'var(--danger)' }} /> : <Minus size={14} style={{ color: 'var(--warning)' }} />;

  const medalColor = (i: number) => i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : 'var(--bg-tertiary)';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Leaderboard</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 28 }}>Rankings across all students</p>

      {/* Top 3 Podium */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 40, flexWrap: 'wrap' }}>
        {sorted.slice(0, 3).map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
            className="glass-card" style={{ padding: 28, textAlign: 'center', width: 200, position: 'relative' }}>
            {i === 0 && <Crown size={28} style={{ color: '#FFD700', position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)' }} />}
            <div className="avatar avatar-lg" style={{ margin: '0 auto 12px', border: `3px solid ${medalColor(i)}` }}>
              {s.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{s.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{s.department}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: medalColor(i) }}>{s.performanceScore}%</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Rank #{i + 1}</div>
          </motion.div>
        ))}
      </div>

      {/* Full Table */}
      <div className="glass-card" style={{ padding: 24 }}>
        <table className="data-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Student</th>
              <th>Section</th>
              <th>Performance</th>
              <th>Attendance</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((s, i) => (
              <tr key={s.id}>
                <td>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: medalColor(i), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: i < 3 ? 'white' : 'var(--text-secondary)' }}>
                    {i + 1}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>
                      {s.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{s.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.studentUniqueId}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-primary">Sec {s.section}</span></td>
                <td><span style={{ fontWeight: 700, color: s.performanceScore >= 80 ? 'var(--success)' : s.performanceScore >= 60 ? 'var(--warning)' : 'var(--danger)' }}>{s.performanceScore}%</span></td>
                <td>{s.attendancePercentage}%</td>
                <td>{trendIcon(s.improvementTrend)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
