'use client';

import React from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, Radar, PieChart, Pie, Cell, Legend,
  ComposedChart,
} from 'recharts';

// ---- Performance Line/Area Chart ----
interface PerformanceChartProps {
  data: { week: string; score: number; tasks?: number; attendance?: number }[];
}

export function PerformanceChart({ data }: PerformanceChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis dataKey="week" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
        <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} domain={[60, 100]} />
        <Tooltip
          contentStyle={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 10,
            fontSize: 13,
            color: 'var(--text-primary)',
          }}
        />
        <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorScore)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// ---- Attendance Chart ----
interface AttendanceChartProps {
  present: number;
  absent: number;
  late: number;
}

export function AttendanceChart({ present, absent, late }: AttendanceChartProps) {
  const data = [
    { name: 'Present', value: present, color: '#10b981' },
    { name: 'Absent', value: absent, color: '#ef4444' },
    { name: 'Late', value: late, color: '#f59e0b' },
  ];

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={65}
          outerRadius={95}
          paddingAngle={5}
          dataKey="value"
          strokeWidth={0}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 10,
            fontSize: 13,
            color: 'var(--text-primary)',
          }}
        />
        <Legend
          verticalAlign="bottom"
          iconType="circle"
          wrapperStyle={{ fontSize: 12, color: 'var(--text-secondary)' }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

// ---- Subject Radar Chart ----
interface RadarChartProps {
  data: { subject: string; score: number }[];
}

export function SkillRadarChart({ data }: RadarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsRadar cx="50%" cy="50%" outerRadius="75%" data={data}>
        <PolarGrid stroke="var(--border-color)" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
        />
        <PolarRadiusAxis
          angle={30}
          domain={[0, 100]}
          tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
        />
        <Radar
          dataKey="score"
          stroke="#6366f1"
          fill="#6366f1"
          fillOpacity={0.2}
          strokeWidth={2}
        />
      </RechartsRadar>
    </ResponsiveContainer>
  );
}

// ---- Subject Marks Bar Chart ----
interface SubjectBarChartProps {
  data: { subject: string; marks: number; maxMarks: number }[];
}

export function SubjectBarChart({ data }: SubjectBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis dataKey="subject" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
        <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} domain={[0, 100]} />
        <Tooltip
          contentStyle={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 10,
            fontSize: 13,
            color: 'var(--text-primary)',
          }}
        />
        <Bar dataKey="marks" radius={[6, 6, 0, 0]} maxBarSize={40}>
          {data.map((entry, i) => (
            <Cell
              key={i}
              fill={
                entry.marks >= 80 ? '#10b981' :
                entry.marks >= 60 ? '#f59e0b' :
                '#ef4444'
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ---- Weekly Progress Composed Chart ----
interface WeeklyProgressProps {
  data: { week: string; score: number; tasks: number; attendance: number }[];
}

export function WeeklyProgressChart({ data }: WeeklyProgressProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis dataKey="week" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
        <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
        <Tooltip
          contentStyle={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 10,
            fontSize: 13,
            color: 'var(--text-primary)',
          }}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-secondary)' }} />
        <Area type="monotone" dataKey="attendance" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth={2} />
        <Bar dataKey="tasks" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={20} />
        <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

// ---- Performance Heatmap ----
interface HeatmapProps {
  data: Record<string, number | string>[];
  subjects: string[];
}

export function PerformanceHeatmap({ data, subjects }: HeatmapProps) {
  const getColor = (value: number) => {
    if (value >= 90) return '#10b981';
    if (value >= 80) return '#22d3ee';
    if (value >= 70) return '#6366f1';
    if (value >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 4 }}>
        <thead>
          <tr>
            <th style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', padding: 8, textAlign: 'left' }}>Day</th>
            {subjects.map(s => (
              <th key={s} style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', padding: 8, textAlign: 'center' }}>
                {s.split(' ').map(w => w[0]).join('')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <td style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', padding: 8 }}>
                {row.day as string}
              </td>
              {subjects.map(s => {
                const val = row[s] as number;
                return (
                  <td key={s} style={{ padding: 4, textAlign: 'center' }}>
                    <div style={{
                      width: '100%',
                      padding: '8px 0',
                      borderRadius: 6,
                      background: getColor(val),
                      color: 'white',
                      fontSize: 12,
                      fontWeight: 600,
                      opacity: 0.85,
                    }}>
                      {val}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
