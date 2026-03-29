'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { logout } from '@/app/services/authService';

export default function HomePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Strict logout on landing page entry to ensure fresh login
    logout();
    setIsAuthenticated(false);
  }, []);

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden font-sans">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none -gl-z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/40 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="glass sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <span className="text-2xl font-extrabold text-slate-900 tracking-tight">TaskFlow</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/login" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Sign In</Link>
              <Link href="/register" className="premium-button text-sm px-6 py-2.5">Get Started</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-50 rounded-full text-indigo-600 text-sm font-bold mb-8 border border-indigo-100 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span>Next Gen Productivity Platform</span>
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
              Manage Tasks <br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-flow">
                Faster Than Ever
              </span>
            </h1>
            <p className="text-xl text-slate-500 font-medium mb-12 leading-relaxed max-w-2xl mx-auto">
              Empower your team with a task management system that feels as premium as your work. 
              Beautiful, fast, and secure – built for high-performance organizations.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link href="/register" className="premium-button text-xl px-12 py-5 shadow-2xl shadow-indigo-200">Start Your Free Trial</Link>
              <Link href="/login" className="glass px-12 py-5 text-xl font-bold text-slate-700 hover:bg-white transition-all border border-slate-200">Watch Demo</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-32 px-6 bg-slate-50/50 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Workflow Mastery', desc: 'Customizable statuses and intuitive drag-and-drop interfaces for peak efficiency.', icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'indigo' },
              { title: 'Team Synergy', desc: 'Secure member approval systems and role-based access for seamless collaboration.', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', color: 'purple' },
              { title: 'Data Intelligence', desc: 'Real-time analytics and beautiful visualizations to track your organization\'s output.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', color: 'pink' }
            ].map((f, i) => (
              <div key={i} className="premium-card p-10 hover:-translate-y-2 transition-transform duration-500">
                <div className={`w-14 h-14 bg-${f.color}-100 rounded-2xl flex items-center justify-center mb-8`}>
                  <svg className={`w-7 h-7 text-${f.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.icon} />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Section */}
      <section className="py-40 px-6">
        <div className="max-w-5xl mx-auto rounded-[3rem] premium-gradient p-1 bg-opacity-10">
          <div className="bg-slate-900 rounded-[2.9rem] p-16 md:p-24 text-center text-white relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
             <h2 className="text-4xl md:text-5xl font-black mb-10 relative z-10 leading-tight">
               Experience the Future of <br /> Task Management Today.
             </h2>
             <Link href="/register" className="inline-block px-12 py-5 bg-white text-slate-900 font-black text-xl rounded-2xl hover:scale-105 transition-transform relative z-10 shadow-2xl">
               Get Started for Free
             </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight">TaskFlow</span>
          </div>
          <p className="text-slate-400 font-bold mb-2">Developed with Excellence</p>
          <p className="text-slate-300 text-sm italic">© {new Date().getFullYear()} TaskFlow. Shaping the future of productivity.</p>
        </div>
      </footer>
    </div>
  );
}
