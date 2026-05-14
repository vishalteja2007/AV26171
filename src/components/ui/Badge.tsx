'use client';

import React from 'react';

type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

export default function Badge({
  children,
  variant = 'primary',
  icon,
  style,
}: BadgeProps) {
  return (
    <span className={`badge badge-${variant}`} style={style}>
      {icon && <span style={{ display: 'flex' }}>{icon}</span>}
      {children}
    </span>
  );
}
