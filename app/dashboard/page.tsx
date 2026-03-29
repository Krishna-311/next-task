'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  dueDate: string;
  priority?: 'low' | 'medium' | 'high';
}

export default function UserDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [processing, setProcessing] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        
        if (!token || !userStr) {
          router.push('/login');
          return;
        }

        const userData = JSON.parse(userStr);
        setUser(userData);

        const res = await fetch('/api/tasks', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (res.ok) {
          const data = await res.json();
          setTasks(data);
        }
      } catch (error) {
        console.error('Error fetching dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [router]);

  const updateTaskStatus = async (taskId: string, currentStatus: string) => {
    setProcessing(taskId);
    try {
      const token = localStorage.getItem('token');
      const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
      
      const res = await fetch(`/api/tasks`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ taskId, status: newStatus })
      });

      if (res.ok) {
        setTasks(prev => prev.map(t => t._id === taskId ? { ...t, status: newStatus as any } : t));
      }
    } catch (error) {
      console.error('Error updating task:', error);
    } finally {
      setProcessing(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const isMissed = (dateStr: string, status: string) => {
    return status !== 'completed' && new Date(dateStr) < new Date();
  };

  const missedTasks = tasks.filter(t => isMissed(t.dueDate, t.status));
  const pendingTasks = tasks.filter(t => t.status === 'pending' && !isMissed(t.dueDate, t.status));
  const completedTasks = tasks.filter(t => t.status === 'completed');
  const completionRate = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      <div className="relative rounded-[2rem] overflow-hidden">
        <div className="absolute inset-0 premium-gradient opacity-90"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse"></div>
        <div className="relative z-10 p-10 md:p-14 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                My Dashboard, <br className="hidden md:block" />
                <span className="text-indigo-200">{user?.name}</span>
              </h1>
              <p className="text-indigo-50/80 text-lg font-medium leading-relaxed">
                {missedTasks.length > 0 
                  ? `You have ${missedTasks.length} late tasks that need attention.`
                  : pendingTasks.length > 0 
                    ? `You have ${pendingTasks.length} tasks to complete.`
                    : "All tasks completed! You're all caught up."}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-center shadow-xl">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200 mb-1">Completed Rate</p>
                <p className="text-3xl font-black">{completionRate}%</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-center shadow-xl">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200 mb-1">Total Tasks</p>
                <p className="text-3xl font-black">{tasks.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-12">
          {missedTasks.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-2xl font-black text-red-600 tracking-tight flex items-center">
                  <span className="relative flex h-3 w-3 mr-3 mt-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  Late Tasks
                </h2>
              </div>
              <div className="space-y-4">
                {missedTasks.map((task) => (
                  <DashboardTaskCard key={task._id} task={task} onUpdate={updateTaskStatus} processing={processing} isOverdue={true} />
                ))}
              </div>
            </div>
          )}

          {/* Active Tasks Block */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Current Tasks</h2>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black rounded-full uppercase tracking-widest">{pendingTasks.length} Active</span>
            </div>
            
            <div className="space-y-4">
              {pendingTasks.length === 0 && missedTasks.length === 0 ? (
                <div className="premium-card p-16 text-center border-dashed border-2 bg-slate-50/50">
                  <p className="text-slate-500 font-medium">All clear for now!</p>
                </div>
              ) : (
                pendingTasks.map((task) => (
                  <DashboardTaskCard key={task._id} task={task} onUpdate={updateTaskStatus} processing={processing} isOverdue={false} />
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          {/* Achievement Sidebar */}
          <div>
             <h2 className="text-2xl font-black text-slate-900 tracking-tight px-2 mb-8">Completed</h2>
             <div className="space-y-4">
               {completedTasks.length === 0 ? (
                 <div className="premium-card p-8 text-center bg-slate-50/30">
                   <p className="text-slate-400 text-sm italic">Nothing yet.</p>
                 </div>
               ) : (
                 completedTasks.map((task) => (
                   <div key={task._id} className="premium-card p-6 opacity-60 hover:opacity-100 transition-opacity">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-600 truncate line-through decoration-slate-300 mr-4">
                          {task.title}
                        </h4>
                        <button 
                          onClick={() => updateTaskStatus(task._id, task.status)}
                          disabled={processing === task._id}
                          className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all flex items-center justify-center shadow-sm"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                   </div>
                 ))
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardTaskCard({ task, onUpdate, processing, isOverdue }: { 
  task: Task, 
  onUpdate: (id: string, status: string) => void, 
  processing: string | null,
  isOverdue: boolean
}) {
  return (
    <div className={`premium-card p-8 group transition-all duration-300 ${isOverdue ? 'border-r-4 border-r-red-500 bg-red-50/5' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-4">
            <span className={`w-2 h-2 rounded-full ${isOverdue ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`}></span>
            <span className={`text-[10px] font-black uppercase tracking-widest ${isOverdue ? 'text-red-500' : 'text-slate-400'}`}>
              {isOverdue ? 'Late' : 'Pending'}
            </span>
          </div>
          <h3 className={`text-2xl font-black mb-3 ${isOverdue ? 'text-red-900' : 'text-slate-900 group-hover:text-indigo-600 transition-colors'}`}>
            {task.title}
          </h3>
          <p className="text-slate-500 text-base leading-relaxed line-clamp-2">
            {task.description}
          </p>
          
          <div className="mt-6 flex items-center text-xs font-black text-slate-400">
            <svg className={`w-4 h-4 mr-2 ${isOverdue ? 'text-red-400' : 'text-indigo-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className={isOverdue ? 'text-red-600' : ''}>
              {new Date(task.dueDate).toLocaleString(undefined, { 
                month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' 
              })}
            </span>
          </div>
        </div>
        
        <button onClick={() => onUpdate(task._id, task.status)} disabled={processing === task._id} className={`ml-6 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm ${isOverdue ? 'bg-red-100 text-red-600 hover:bg-red-600 hover:text-white' : 'bg-slate-50 text-slate-400 hover:bg-emerald-500 hover:text-white'} ${processing === task._id ? 'opacity-50 cursor-not-allowed' : ''}`}>{processing === task._id ? <div className="w-5 h-5 border-2 border-current border-t-transparent animate-spin rounded-full"></div> : <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}</button>
      </div>
    </div>
  );
}
