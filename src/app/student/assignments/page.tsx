'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Clock, FileText } from 'lucide-react';
import { mockAssignments } from '@/lib/mockData';

export default function AssignmentsPage() {
  const grouped = {
    pending: mockAssignments.filter(a => a.status === 'pending'),
    submitted: mockAssignments.filter(a => a.status === 'submitted'),
    graded: mockAssignments.filter(a => a.status === 'graded'),
  };

  const statusConfig: Record<string, { color: string; icon: React.ReactNode; badge: string }> = {
    pending: { color: 'var(--warning)', icon: <Clock size={18} />, badge: 'badge-warning' },
    submitted: { color: 'var(--info)', icon: <FileText size={18} />, badge: 'badge-info' },
    graded: { color: 'var(--success)', icon: <CheckCircle size={18} />, badge: 'badge-success' },
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Assignments</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 28 }}>Track your submissions and grades</p>

      {/* Summary Cards */}
      <div className="grid-stats" style={{ marginBottom: 28 }}>
        {Object.entries(grouped).map(([status, items]) => {
          const cfg = statusConfig[status];
          return (
            <div key={status} className="glass-card stat-card" style={{ padding: 20 }}>
              <div className="stat-icon" style={{ background: `${cfg.color}15`, color: cfg.color }}>{cfg.icon}</div>
              <div>
                <div className="stat-label" style={{ textTransform: 'capitalize' }}>{status}</div>
                <div className="stat-value" style={{ fontSize: 28 }}>{items.length}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Assignment List */}
      {Object.entries(grouped).map(([status, items]) => (
        items.length > 0 && (
          <div key={status} style={{ marginBottom: 28 }}>
            <h3 className="section-title" style={{ textTransform: 'capitalize', marginBottom: 12 }}>
              {status === 'pending' ? '⏳' : status === 'submitted' ? '📤' : '✅'} {status} ({items.length})
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 16 }}>
              {items.map(a => {
                const cfg = statusConfig[status];
                return (
                  <div key={a.id} className="glass-card" style={{ padding: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                      <div style={{ width: 42, height: 42, borderRadius: 12, background: `${cfg.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: cfg.color, flexShrink: 0 }}>
                        {cfg.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{a.title}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{a.subject}</div>
                        <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-secondary)' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={12} /> Due: {a.dueDate}</span>
                          {a.grade !== undefined && <span>Grade: <b style={{ color: 'var(--success)' }}>{a.grade}/{a.maxGrade}</b></span>}
                        </div>
                      </div>
                      <span className={`badge ${cfg.badge}`}>{status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )
      ))}
    </motion.div>
  );
}
