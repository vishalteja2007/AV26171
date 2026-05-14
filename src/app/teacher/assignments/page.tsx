'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, CheckCircle, Clock, FileText } from 'lucide-react';
import { mockAssignments } from '@/lib/mockData';

export default function TeacherAssignmentsPage() {
  const all = mockAssignments;
  const pending = all.filter(a => a.status === 'pending');
  const submitted = all.filter(a => a.status === 'submitted');
  const graded = all.filter(a => a.status === 'graded');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Assignment Management</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 28 }}>Review and grade student submissions</p>

      <div className="grid-stats" style={{ marginBottom: 28 }}>
        <div className="glass-card stat-card" style={{ padding: 20 }}>
          <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.1)', color: 'var(--warning)' }}><Clock size={22} /></div>
          <div><div className="stat-label">Pending</div><div className="stat-value">{pending.length}</div></div>
        </div>
        <div className="glass-card stat-card" style={{ padding: 20 }}>
          <div className="stat-icon" style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--info)' }}><FileText size={22} /></div>
          <div><div className="stat-label">Submitted</div><div className="stat-value">{submitted.length}</div></div>
        </div>
        <div className="glass-card stat-card" style={{ padding: 20 }}>
          <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)' }}><CheckCircle size={22} /></div>
          <div><div className="stat-label">Graded</div><div className="stat-value">{graded.length}</div></div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: 24 }}>
        <table className="data-table" style={{ width: '100%' }}>
          <thead>
            <tr><th>Title</th><th>Subject</th><th>Student</th><th>Due Date</th><th>Status</th><th>Grade</th></tr>
          </thead>
          <tbody>
            {all.map(a => (
              <tr key={a.id}>
                <td style={{ fontWeight: 600 }}>{a.title}</td>
                <td style={{ fontSize: 13 }}>{a.subject}</td>
                <td style={{ fontSize: 13, color: 'var(--text-muted)' }}>{a.studentId}</td>
                <td style={{ fontSize: 13 }}>{a.dueDate}</td>
                <td>
                  <span className={`badge ${a.status === 'graded' ? 'badge-success' : a.status === 'submitted' ? 'badge-info' : 'badge-warning'}`}>
                    {a.status}
                  </span>
                </td>
                <td style={{ fontWeight: 600 }}>{a.grade ? `${a.grade}/${a.maxGrade}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
