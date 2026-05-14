'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { PerformanceChart, SkillRadarChart, SubjectBarChart, PerformanceHeatmap, WeeklyProgressChart } from '@/components/Charts';
import { mockSubjectAnalysis, performanceHeatmapData } from '@/lib/mockData';
import { weeklyPerformanceData, mockPerformance } from '@/data/mockPerformance';

const subjects = ['Data Structures', 'Machine Learning', 'Database Systems', 'Web Development', 'Operating Systems'];

export default function PerformancePage() {
  const radarData = mockSubjectAnalysis.map(s => ({ subject: s.subject, score: s.score }));
  const barData = mockSubjectAnalysis.map(s => ({ subject: s.subject.split(' ').map(w => w[0]).join(''), marks: s.score, maxMarks: 100 }));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Performance Analytics</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 28 }}>Detailed view of your academic performance</p>

      <div className="grid-2">
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Performance Trend</h3>
          <p className="section-subtitle">Weekly score over time</p>
          <PerformanceChart data={weeklyPerformanceData} />
        </div>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Skill Radar</h3>
          <p className="section-subtitle">Proficiency across subjects</p>
          <SkillRadarChart data={radarData} />
        </div>
      </div>

      <div className="grid-2" style={{ marginTop: 24 }}>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Subject Scores</h3>
          <p className="section-subtitle">Current semester marks</p>
          <SubjectBarChart data={barData} />
        </div>
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 className="section-title">Weekly Progress</h3>
          <p className="section-subtitle">Score, tasks & attendance combined</p>
          <WeeklyProgressChart data={weeklyPerformanceData} />
        </div>
      </div>

      <div className="glass-card" style={{ padding: 24, marginTop: 24 }}>
        <h3 className="section-title">Performance Heatmap</h3>
        <p className="section-subtitle">Daily scores by subject</p>
        <PerformanceHeatmap data={performanceHeatmapData} subjects={subjects} />
      </div>

      <div className="glass-card" style={{ padding: 24, marginTop: 24 }}>
        <h3 className="section-title">Detailed Subject Analysis</h3>
        <p className="section-subtitle">AI-powered insights per subject</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16, marginTop: 16 }}>
          {mockSubjectAnalysis.map(sub => {
            const Icon = sub.trend === 'up' ? TrendingUp : sub.trend === 'down' ? TrendingDown : Minus;
            const color = sub.trend === 'up' ? 'var(--success)' : sub.trend === 'down' ? 'var(--danger)' : 'var(--warning)';
            return (
              <div key={sub.subject} style={{ padding: 20, borderRadius: 12, background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{sub.subject}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Icon size={16} style={{ color }} />
                    <span style={{ fontSize: 18, fontWeight: 800, color }}>{sub.score}%</span>
                  </div>
                </div>
                <div className="progress-bar-container" style={{ marginBottom: 10 }}>
                  <div className="progress-bar-fill" style={{ width: `${sub.score}%` }} />
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>{sub.recommendation}</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
