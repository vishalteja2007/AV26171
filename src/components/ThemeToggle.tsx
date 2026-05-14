'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn-icon btn-ghost"
      aria-label="Toggle theme"
      style={{
        width: 40,
        height: 40,
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 250ms ease',
      }}
    >
      {theme === 'dark' ? (
        <Sun size={18} style={{ color: 'var(--warning)' }} />
      ) : (
        <Moon size={18} style={{ color: 'var(--primary)' }} />
      )}
    </button>
  );
}
