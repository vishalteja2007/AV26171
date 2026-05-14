'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  error?: string;
  helperText?: string;
}

export default function Input({
  label,
  icon,
  error,
  helperText,
  style,
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={inputId} className="input-label">{label}</label>
      )}
      <div style={{ position: 'relative' }}>
        {icon && (
          <span style={{
            position: 'absolute', left: 14, top: '50%',
            transform: 'translateY(-50%)', color: 'var(--text-muted)',
            display: 'flex',
          }}>
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className="input-field"
          style={{
            paddingLeft: icon ? 42 : 16,
            borderColor: error ? 'var(--danger)' : undefined,
            ...style,
          }}
          {...props}
        />
      </div>
      {error && (
        <span style={{ fontSize: 12, color: 'var(--danger)', marginTop: 4, display: 'block' }}>
          {error}
        </span>
      )}
      {helperText && !error && (
        <span style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, display: 'block' }}>
          {helperText}
        </span>
      )}
    </div>
  );
}
