'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Video, HelpCircle, FileText, CheckCircle, Play } from 'lucide-react';
import { mockLearningTasks, mockSubjectAnalysis } from '@/lib/mockData';

const iconMap: Record<string, React.ReactNode> = {
  video: <Video size={18} />,
  quiz: <HelpCircle size={18} />,
  reading: <FileText size={18} />,
  practice: <BookOpen size={18} />,
};

const colorMap: Record<string, string> = {
  easy: 'var(--success)', medium: 'var(--warning)', hard: 'var(--danger)',
};

export default function LearningPage() {
  const completed = mockLearningTasks.filter(t => t.completed);
  const pending = mockLearningTasks.filter(t => !t.completed);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Learning Path</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 28 }}>AI-curated tasks based on your performance</p>

      {/* Progress Banner */}
      <div className="glass-card" style={{ padding: 24, marginBottom: 24, borderLeft: '4px solid var(--success)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle size={28} style={{ color: 'var(--success)' }} />
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>{completed.length}/{mockLearningTasks.length} Completed</div>
            <div className="progress-bar-container" style={{ width: 200, marginTop: 8 }}>
              <div className="progress-bar-fill" style={{ width: `${(completed.length / mockLearningTasks.length) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Focus */}
      <div className="glass-card" style={{ padding: 24, marginBottom: 24 }}>
        <h3 className="section-title">🎯 AI Recommended Focus Areas</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
          {mockSubjectAnalysis.filter(s => s.score < 92).map(s => (
            <div key={s.subject} style={{ padding: '10px 16px', borderRadius: 10, background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s.subject}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>{s.score}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Tasks */}
      <h3 className="section-title" style={{ marginBottom: 16 }}>📚 Pending Tasks</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 16, marginBottom: 32 }}>
        {pending.map(task => (
          <motion.div key={task.id} className="glass-card" style={{ padding: 20, cursor: 'pointer' }} whileHover={{ scale: 1.01 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${colorMap[task.difficulty]}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colorMap[task.difficulty], flexShrink: 0 }}>
                {iconMap[task.type]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{task.title}</div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{task.description}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className="badge badge-primary" style={{ fontSize: 10 }}>{task.subject}</span>
                  <span className={`badge ${task.difficulty === 'easy' ? 'badge-success' : task.difficulty === 'medium' ? 'badge-warning' : 'badge-danger'}`} style={{ fontSize: 10 }}>{task.difficulty}</span>
                </div>
              </div>
              <button className="btn btn-primary btn-sm" style={{ padding: '6px 12px', borderRadius: 8 }}>
                <Play size={12} /> Start
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Completed */}
      <h3 className="section-title" style={{ marginBottom: 16 }}>✅ Completed</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 16 }}>
        {completed.map(task => (
          <div key={task.id} className="glass-card-static" style={{ padding: 20, opacity: 0.7 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <CheckCircle size={20} style={{ color: 'var(--success)', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', textDecoration: 'line-through' }}>{task.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{task.subject}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
