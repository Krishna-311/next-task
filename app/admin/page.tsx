'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    pendingUsers: 0,
    totalTasks: 0,
    completedTasks: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const [usersRes, tasksRes] = await Promise.all([
          fetch('/api/admin/users', { headers: { 'Authorization': `Bearer ${token}` } }),
          fetch('/api/tasks', { headers: { 'Authorization': `Bearer ${token}` } })
        ]);

        if (usersRes.ok && tasksRes.ok) {
          const users = await usersRes.json();
          const tasks = await tasksRes.json();
          
          setStats({
            totalUsers: users.length,
            pendingUsers: users.filter((u: any) => u.status === 'pending').length,
            totalTasks: tasks.length,
            completedTasks: tasks.filter((t: any) => t.status === 'completed').length
          });
        }
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    { name: 'Total Members', value: stats.totalUsers, icon: 'Users', color: 'from-blue-500 to-indigo-600' },
    { name: 'Pending Approvals', value: stats.pendingUsers, icon: 'Clock', color: 'from-amber-400 to-orange-500' },
    { name: 'Total Tasks', value: stats.totalTasks, icon: 'ClipboardList', color: 'from-purple-500 to-pink-600' },
    { name: 'Completed Tasks', value: stats.totalTasks ? `${Math.round((stats.completedTasks / stats.totalTasks) * 100)}%` : '0%', icon: 'TrendingUp', color: 'from-emerald-400 to-teal-500' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Admin Overview</h1>
          <p className="text-slate-500 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Link href="/admin/tasks" className="premium-button flex items-center"><svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Create Task</Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="premium-card p-6 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -mr-12 -mt-12 transition-transform duration-500 group-hover:scale-150`}></div>
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg shadow-indigo-100`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {stat.icon === 'Users' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />}
                  {stat.icon === 'Clock' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />}
                  {stat.icon === 'ClipboardList' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />}
                  {stat.icon === 'TrendingUp' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />}
                </svg>
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{stat.name}</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="premium-card p-8 font-sans">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/admin/users" className="flex items-center p-4 rounded-3xl border-2 border-slate-50 hover:border-indigo-100 hover:bg-slate-50 transition-all group"><div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 mr-4 group-hover:scale-110 transition-transform"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg></div><div><h4 className="font-bold text-slate-900">Manage Users</h4><p className="text-xs text-slate-500">Review and approve new members</p></div></Link>
              <Link href="/admin/tasks" className="flex items-center p-4 rounded-3xl border-2 border-slate-50 hover:border-indigo-100 hover:bg-slate-50 transition-all group"><div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 mr-4 group-hover:scale-110 transition-transform"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg></div><div><h4 className="font-bold text-slate-900">Assign Tasks</h4><p className="text-xs text-slate-500">Distribute work to your team</p></div></Link>
            </div>
          </div>
        </div>

        {/* System Health / Status */}
        <div className="space-y-6">
          <div className="premium-card p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6 font-sans">Pending Work</h2>
            <div className="space-y-4">
              {stats.pendingUsers > 0 && (
                 <div className="flex items-center p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <div className="w-2 h-2 rounded-full bg-amber-400 mr-3 animate-pulse"></div>
                  <p className="text-sm font-medium text-amber-900">{stats.pendingUsers} new users awaiting review</p>
                </div>
              )}
              <div className="flex items-center p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                <div className="w-2 h-2 rounded-full bg-indigo-400 mr-3"></div>
                <p className="text-sm font-medium text-indigo-900">{stats.totalTasks - stats.completedTasks} tasks in progress</p>
              </div>
            </div>
            <Link href="/admin/tasks" className="block w-full text-center mt-6 py-2 text-sm font-bold text-indigo-600 border-2 border-indigo-100 rounded-2xl hover:bg-indigo-50 transition-colors">
              View Detailed Reports
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
