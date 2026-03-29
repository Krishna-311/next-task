'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { logout } from '@/app/services/authService';

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch {
        console.error('Failed to parse user data');
      }
    }
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const navItems = user?.role === 'admin' 
    ? [
        { name: 'Overview', href: '/admin', icon: (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        )},
        { name: 'Users', href: '/admin/users', icon: (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        )},
        { name: 'Tasks', href: '/admin/tasks', icon: (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        )},
      ]
    : [
        { name: 'My Tasks', href: '/dashboard', icon: (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        )},
      ];

  return (
    <div className="fixed inset-y-0 left-0 w-72 bg-[#020617] h-full z-50 flex flex-col border-r border-white/5 shadow-[20px_0_50px_-20px_rgba(0,0,0,0.5)]">
      {/* Mesh Glow */}
      <div className="absolute top-0 left-0 w-full h-32 bg-indigo-600/10 blur-[60px] pointer-events-none"></div>

      {/* Logo */}
      <div className="p-8 pb-4 relative z-10">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
            <svg className="w-7 h-7 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-2xl font-black text-white tracking-tighter">TaskFlow</span>
        </Link>
      </div>

      <div className="flex-1 px-4 py-8 space-y-2 relative z-10">
        <p className="px-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6">Navigation</p>
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center px-4 py-4 rounded-[1.25rem] transition-all duration-300 group overflow-hidden relative ${
                pathname === item.href
                  ? 'bg-indigo-600/10 text-white border border-white/10'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {pathname === item.href && (
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-transparent opacity-50"></div>
              )}
              <div className={`mr-4 p-2.5 rounded-xl transition-all duration-500 relative z-10 ${
                pathname === item.href 
                  ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]' 
                  : 'bg-white/5 text-slate-500 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110'
              }`}>
                {item.icon}
              </div>
              <span className={`font-bold text-sm tracking-tight relative z-10 ${
                pathname === item.href ? 'text-white' : 'group-hover:text-white'
              }`}>
                {item.name}
              </span>
              {pathname === item.href && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.8)] relative z-10"></div>
              )}
            </Link>
          ))}
        </nav>
      </div>

      {/* User Profile Footer */}
      <div className="p-6 mt-auto relative z-10">
        <div className="bg-white/5 backdrop-blur-3xl rounded-[2rem] p-6 border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.3)] group/profile overflow-hidden relative">
          {/* Internal Glow */}
          <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-indigo-500/10 rounded-full blur-[30px] group-hover/profile:scale-150 transition-transform duration-700"></div>
          
          <div className="flex items-center mb-6 relative z-10">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[1.25rem] flex items-center justify-center text-white font-black text-xl shadow-[0_5px_15px_rgba(79,70,229,0.4)] border border-white/20 transform group-hover/profile:scale-105 transition-all">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="ml-4 min-w-0">
              <p className="text-sm font-black text-white truncate leading-tight mb-1">{user?.name || 'User'}</p>
              <div className="flex items-center space-x-2">
                  {user?.role === 'admin' ? 'Admin' : 'Member'}
                {user?.position && (
                  <span className="inline-flex px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest bg-white/5 text-slate-400 border border-white/10">
                    {user.position}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full h-12 flex items-center justify-center bg-white/5 hover:bg-red-500/10 text-slate-400 hover:text-red-400 font-black text-[10px] uppercase tracking-[0.2em] rounded-xl border border-white/5 hover:border-red-500/20 transition-all duration-300 group/logout relative z-10"><svg className="w-4 h-4 mr-3 transition-transform group-hover/logout:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>Logout</button>
        </div>
      </div>
    </div>
  );
}
