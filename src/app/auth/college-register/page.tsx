'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, Building2, Hash, User, Mail, Lock, ArrowRight, Check } from 'lucide-react';

export default function CollegeRegisterPage() {
  const [form, setForm] = useState({ name: '', uniqueId: '', adminName: '', email: '', password: '', confirmPassword: '' });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock registration
    setSuccess(true);
  };

  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  if (success) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'var(--bg-primary)' }}>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card" style={{ padding: 48, textAlign: 'center', maxWidth: 400 }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <Check size={32} style={{ color: 'var(--success)' }} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>Registration Successful!</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>Your college has been registered. You can now set up student and teacher accounts.</p>
          <Link href="/auth/login" className="btn btn-primary" style={{ width: '100%' }}>Go to Login <ArrowRight size={16} /></Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)', filter: 'blur(60px)' }} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ width: '100%', maxWidth: 500, padding: 40 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Building2 size={26} color="white" />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>Register College</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Set up your institution on AdaptLearn</p>
        </div>

        <form onSubmit={handleSubmit}>
          {[
            { key: 'name', label: 'College Name', icon: <Building2 size={16} />, placeholder: 'e.g. Vellore Institute of Technology', type: 'text' },
            { key: 'uniqueId', label: 'College Unique ID', icon: <Hash size={16} />, placeholder: 'e.g. VIT-2024', type: 'text' },
            { key: 'adminName', label: 'Admin Name', icon: <User size={16} />, placeholder: 'Full name', type: 'text' },
            { key: 'email', label: 'Admin Email', icon: <Mail size={16} />, placeholder: 'admin@college.edu', type: 'email' },
            { key: 'password', label: 'Password', icon: <Lock size={16} />, placeholder: 'Min 8 characters', type: 'password' },
            { key: 'confirmPassword', label: 'Confirm Password', icon: <Lock size={16} />, placeholder: 'Re-enter password', type: 'password' },
          ].map(f => (
            <div key={f.key} className="input-group">
              <label className="input-label">{f.label}</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>{f.icon}</span>
                <input type={f.type} className="input-field" style={{ paddingLeft: 42 }} placeholder={f.placeholder} value={form[f.key as keyof typeof form]} onChange={e => update(f.key, e.target.value)} required />
              </div>
            </div>
          ))}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }}>
            Register College <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--text-secondary)' }}>
          Already registered? <Link href="/auth/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Sign In</Link>
        </div>
      </motion.div>
    </div>
  );
}
