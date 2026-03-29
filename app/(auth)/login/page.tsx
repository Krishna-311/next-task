'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { login } from '../../services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userData = await login({ email, password });
      if (userData.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
      setTimeout(() => router.refresh(), 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-6 lg:p-12 relative overflow-hidden font-sans">
      {/* Mesh Gradient Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse-slow delay-700"></div>
      <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-blue-500/10 rounded-full blur-[80px]"></div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 relative z-10 scale-up">
        {/* Left Side: Branding & Value Prop */}
        <div className="flex flex-col justify-center text-white space-y-12">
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
              Design the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Future of Work.</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-md font-medium leading-relaxed">
              Experience a task management ecosystem built for the next generation of high-performance teams.
            </p>
          </div>        
        </div>

        {/* Right Side: Auth Form */}
        <div className="flex items-center justify-center lg:justify-end">
          <div className="w-full max-w-md glass-dark p-10 lg:p-14 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 relative">
            {/* Form Glow */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-[60px] pointer-events-none"></div>
            
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-black text-white tracking-tight">Login</h2>
              <p className="text-slate-500 text-sm font-bold mt-2">Welcome back. Please login to your account.</p>
            </div>

            {error && (
              <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl animate-fade-in flex items-center space-x-3">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                   <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                   </svg>
                </div>
                <p className="text-sm text-red-200 font-bold">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Email Address</label>
                <div className="relative group">
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:border-indigo-500 focus:bg-slate-900 transition-all outline-none" placeholder="name@company.com" />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 transition-colors group-hover:text-indigo-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Password</label>
                  <a href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 hover:text-indigo-300">Forgot?</a>
                </div>
                <div className="relative group">
                  <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:border-indigo-500 focus:bg-slate-900 transition-all outline-none" placeholder="••••••••" />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 transition-colors group-hover:text-indigo-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                </div>
              </div>

                <button type="submit" disabled={loading} className="w-full premium-button h-14 rounded-2xl text-base font-black tracking-widest uppercase relative overflow-hidden group shadow-[0_10px_30px_rgba(79,70,229,0.3)]"><div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div><span className="relative z-10">{loading ? 'Logging in...' : 'Login Now'}</span></button>
            </form>

            <div className="mt-10 text-center">
              <p className="text-slate-500 text-xs font-bold">
                New here? {' '}
                <Link href="/register" className="text-white hover:text-indigo-400 transition-colors underline-offset-4 underline">
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
