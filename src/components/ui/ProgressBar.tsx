'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: string;
  height?: number;
  animated?: boolean;
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  showValue = true,
  color,
  height = 8,
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  const getColor = () => {
    if (color) return color;
    if (percentage >= 80) return 'var(--success)';
    if (percentage >= 60) return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div>
      {(label || showValue) && (
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          marginBottom: 6, fontSize: 13,
        }}>
          {label && <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>}
          {showValue && <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{percentage}%</span>}
        </div>
      )}
      <div style={{
        width: '100%', height, background: 'var(--bg-tertiary)',
        borderRadius: height / 2, overflow: 'hidden',
      }}>
        <motion.div
          initial={animated ? { width: 0 } : { width: `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          style={{
            height: '100%', borderRadius: height / 2,
            background: getColor(),
          }}
        />
      </div>
    </div>
  );
}
