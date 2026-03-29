'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { register } from '../../services/authService';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [position, setPosition] = useState<'Frontend' | 'Backend' | 'Designer' | 'Fullstack'>('Frontend');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await register({ name, email, password, role, position });
      setSuccess('Check your inbox! Your account is pending admin approval.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const positions = ['Frontend', 'Backend', 'Designer', 'Fullstack'];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-6 lg:p-12 relative overflow-hidden font-sans">
      {/* Mesh Gradient Background */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600/20 rounded-full blur-[120px] animate-pulse-slow delay-700"></div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 relative z-10 scale-up">
        {/* Left Side: Onboarding Visualization */}
        <div className="flex flex-col justify-center text-white space-y-12 order-2 lg:order-1">
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center space-x-3 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-3xl font-black tracking-tighter">TaskFlow</span>
            </Link>
            
            <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-[1.05] text-balance">
              Join <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">TaskFlow.</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-md font-medium leading-relaxed">
              Step into a high-security environment designed for top-tier professional collaboration.
            </p>
          </div>

          <div className="space-y-6 max-w-md">
            {[
              { id: '01', title: 'Account', desc: 'Create your professional profile.' },
              { id: '02', title: 'Approval', desc: 'Wait for an admin to approve you.' },
              { id: '03', title: 'Dashboard', desc: 'Start managing your tasks.' }
            ].map((step) => (
              <div key={step.id} className="flex items-start space-x-6 p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl group hover:bg-white/10 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-xs font-black text-white group-hover:bg-blue-600 transition-colors">
                  {step.id}
                </div>
                <div>
                   <h3 className="text-sm font-black text-white uppercase tracking-widest">{step.title}</h3>
                   <p className="text-sm text-slate-500 font-bold mt-1 line-clamp-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Register Form */}
        <div className="flex items-center justify-center lg:justify-end order-1 lg:order-2">
          <div className="w-full max-w-md glass-dark p-10 lg:p-14 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-[60px] pointer-events-none"></div>
            
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-black text-white tracking-tight">Register</h2>
              <p className="text-slate-500 text-sm font-bold mt-2 italic">Fill in your details to get started.</p>
            </div>

            {error && (
              <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl animate-fade-in flex items-center space-x-3">
                <p className="text-sm text-red-200 font-bold">{error}</p>
              </div>
            )}

            {success ? (
              <div className="text-center space-y-8 animate-fade-in py-10">
                <div className="w-24 h-24 bg-emerald-500/20 border-2 border-emerald-500/50 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                   <svg className="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                   </svg>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-black text-white">Registration Successful</h3>
                  <p className="text-slate-400 font-medium leading-relaxed">{success}</p>
                </div>
                <Link href="/login" className="premium-button block w-full py-4 text-sm font-black tracking-widest uppercase">
                  Go to Login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Professional Role</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {positions.map((pos) => (
                      <button key={pos} type="button" onClick={() => setPosition(pos as any)} className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl border-2 transition-all duration-300 ${position === pos ? 'bg-indigo-600/10 border-indigo-500/50 text-white' : 'bg-slate-900/50 border-white/5 text-slate-500 hover:border-white/10'}`}><span className="text-[9px] font-black uppercase tracking-widest">{pos}</span></button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Full Name</label>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:border-blue-500 focus:bg-slate-900 transition-all outline-none" placeholder="John Doe" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Email Address</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:border-blue-500 focus:bg-slate-900 transition-all outline-none" placeholder="name@company.com" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Password</label>
                    <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:border-blue-500 focus:bg-slate-900 transition-all outline-none" placeholder="••••••••" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Verify</label>
                    <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:border-blue-500 focus:bg-slate-900 transition-all outline-none" placeholder="••••••••" />
                  </div>
                </div>

                <button type="submit" disabled={loading} className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl text-base font-black tracking-widest uppercase relative overflow-hidden group shadow-[0_10px_30px_rgba(37,99,235,0.3)] mt-4 transition-all hover:scale-105 active:scale-95"><div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div><span className="relative z-10">{loading ? 'Creating...' : 'Create Account'}</span></button>
              </form>
            )}

            {!success && (
              <div className="mt-10 text-center">
                <p className="text-slate-500 text-xs font-bold">
                  Already a member? {' '}
                  <Link href="/login" className="text-white hover:text-blue-400 transition-colors underline-offset-4 underline">
                    Login here
                  </Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
