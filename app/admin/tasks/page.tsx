'use client';

import React, { useEffect, useState } from 'react';

interface UserInfo {
  _id: string;
  name: string;
  email: string;
}

interface Task {
  _id: string;
  title: string;
  description: string;
  assignedTo: UserInfo[];
  status: 'pending' | 'completed';
  dueDate: string;
}

interface User {
  _id: string;
  name: string;
  status: string;
  position: string;
}

export default function TaskManagement() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState<string[]>([]);
  const [dueDate, setDueDate] = useState('');

  const [showAddUser, setShowAddUser] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserRole, setNewUserRole] = useState<'user' | 'admin'>('user');
  const [newUserPosition, setNewUserPosition] = useState<'Frontend' | 'Backend' | 'Designer' | 'Fullstack'>('Frontend');
  const [creatingUser, setCreatingUser] = useState(false);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const [tasksRes, usersRes] = await Promise.all([
        fetch('/api/tasks', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/users', { headers: { Authorization: `Bearer ${token}` } })
      ]);

      if (tasksRes.ok && usersRes.ok) {
        const tasksData = await tasksRes.json();
        const usersData = await usersRes.json();
        setTasks(tasksData);
        setUsers(usersData.filter((u: User) => u.status === 'approved'));
      }
    } catch (err) {
      console.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (assignedTo.length === 0) {
      alert('Please select at least one member');
      return;
    }
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description, assignedTo, dueDate }),
      });

      if (res.ok) {
        setTitle('');
        setDescription('');
        setAssignedTo([]);
        setDueDate('');
        fetchData();
      }
    } catch (err) {
      console.error('Error creating task:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingUser(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: newUserName,
          email: newUserEmail,
          password: newUserPassword,
          role: newUserRole,
          position: newUserPosition
        }),
      });

      if (res.ok) {
        const newUser = await res.json();
        setUsers(prev => [newUser, ...prev]);
        setNewUserName('');
        setNewUserEmail('');
        setNewUserPassword('');
        setShowAddUser(false);
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to create user');
      }
    } catch (err) {
      console.error('Error creating user:', err);
    } finally {
      setCreatingUser(false);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setTasks(tasks.filter(t => t._id !== taskId));
      }
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const toggleUserSelection = (userId: string) => {
    setAssignedTo(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const isMissed = (dateStr: string, status: string) => {
    return status !== 'completed' && new Date(dateStr) < new Date();
  };

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const missedTasks = tasks.filter(t => isMissed(t.dueDate, t.status));
  const pendingTasks = tasks.filter(t => t.status === 'pending' && !isMissed(t.dueDate, t.status));
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div className="space-y-10 animate-fade-in mb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Task Management</h1>
          <p className="text-slate-500 mt-1">Create, assign, and track tasks.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-8">
          <div className="premium-card p-6 bg-indigo-600/5 border-indigo-500/20">
            <button
              onClick={() => setShowAddUser(!showAddUser)}
              className="w-full flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3 text-indigo-400 group-hover:text-indigo-300 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
                <h2 className="text-sm font-black uppercase tracking-widest">Add New Member</h2>
              </div>
              <svg className={`w-5 h-5 text-slate-500 transition-transform ${showAddUser ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showAddUser && (
              <form onSubmit={handleCreateUser} className="mt-6 space-y-4 animate-fade-in">
                <div className="space-y-4">
                  <input type="text" required value={newUserName} onChange={(e) => setNewUserName(e.target.value)} className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-xs font-bold focus:border-indigo-500 outline-none" placeholder="Full Name" />
                  <input type="email" required value={newUserEmail} onChange={(e) => setNewUserEmail(e.target.value)} className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-xs font-bold focus:border-indigo-500 outline-none" placeholder="Email Address" />
                  <input type="password" required value={newUserPassword} onChange={(e) => setNewUserPassword(e.target.value)} className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-xs font-bold focus:border-indigo-500 outline-none" placeholder="Secure Password" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {['Frontend', 'Backend', 'Designer', 'Fullstack'].map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setNewUserPosition(pos as any)}
                      className={`py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${newUserPosition === pos ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white/5 text-slate-500 hover:bg-white/10'
                        }`}
                    >
                      {pos}
                    </button>
                  ))}

                </div>

                <button type="submit" disabled={creatingUser} className="w-full h-10 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-xl shadow-lg transition-all">{creatingUser ? 'Adding...' : 'Add Member'}</button>
              </form>
            )}
          </div>

          <div className="premium-card p-8 sticky top-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6 font-sans">Assign New Task</h2>
            <form onSubmit={handleCreateTask} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Task Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="premium-input block w-full px-4 py-3 text-slate-900 rounded-xl text-sm"
                  placeholder="e.g. Update API Documentation"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description</label>
                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="premium-input block w-full px-4 py-3 text-slate-900 rounded-xl text-sm resize-none"
                  placeholder="Provide detailed instructions..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Assign To (Multiple)</label>
                <div className="max-h-48 overflow-y-auto border border-slate-100 rounded-xl p-3 space-y-2 bg-slate-50/50">
                  {users.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No approved members found.</p>
                  ) : (
                    users.map(u => (
                      <label key={u._id} className="flex items-center justify-between p-2 rounded-lg hover:bg-white cursor-pointer group transition-colors">
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            checked={assignedTo.includes(u._id)}
                            onChange={() => toggleUserSelection(u._id)}
                            className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                          />
                          <span className="text-sm font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">{u.name}</span>
                        </div>
                        <span className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-slate-200 text-slate-500">
                          {u.position}
                        </span>
                      </label>
                    ))
                  )}
                </div>
                <p className="text-[10px] text-slate-400 mt-2 italic">{assignedTo.length} members selected</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Due Date & Time</label>
                <input type="datetime-local" required value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="premium-input block w-full px-4 py-3 text-slate-900 rounded-xl text-sm" />
              </div>

              <button type="submit" disabled={submitting} className="premium-button w-full flex justify-center py-3 mt-4">{submitting ? 'Creating...' : 'Assign Task'}</button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-12">
          {missedTasks.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-2xl font-black text-red-600 tracking-tight flex items-center">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Late Tasks
                </h2>
                <span className="px-3 py-1 bg-red-100 text-red-700 text-[10px] font-black rounded-full uppercase tracking-widest">{missedTasks.length} Late</span>
              </div>
              <div className="space-y-4">
                {missedTasks.map((task) => (
                  <TaskCard key={task._id} task={task} onDelete={handleDeleteTask} isOverdue={true} />
                ))}
              </div>
            </div>
          )}

          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Team Progress</h2>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{pendingTasks.length} Active Tasks</span>
            </div>

            <div className="space-y-4">
              {pendingTasks.length === 0 && missedTasks.length === 0 ? (
                <div className="premium-card p-12 text-center bg-slate-50 border-dashed border-2">
                  <p className="text-slate-500">No active tasks.</p>
                </div>
              ) : (
                pendingTasks.map((task) => (
                  <TaskCard key={task._id} task={task} onDelete={handleDeleteTask} isOverdue={false} />
                ))
              )}
            </div>
          </div>

          {/* Completed Tasks Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-bold text-emerald-600 tracking-tight flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                Completed Tasks
              </h2>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-full uppercase tracking-widest">{completedTasks.length} Done</span>
            </div>
            
            <div className="space-y-4">
              {completedTasks.length === 0 ? (
                <div className="premium-card p-8 text-center bg-slate-50/50 italic text-slate-400 text-sm">
                  No tasks completed yet.
                </div>
              ) : (
                completedTasks.map((task) => (
                  <div key={task._id} className="opacity-75 hover:opacity-100 transition-opacity">
                    <TaskCard task={task} onDelete={handleDeleteTask} isOverdue={false} />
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

function TaskCard({ task, onDelete, isOverdue }: { task: Task, onDelete: (id: string) => void, isOverdue: boolean }) {
  return (
    <div className={`premium-card p-6 group transition-all duration-300 ${isOverdue ? 'border-l-4 border-l-red-500 bg-red-50/10' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${task.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
              isOverdue ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-amber-100 text-amber-700'
              }`}>
              {isOverdue ? 'Late' : task.status}
            </span>
            <div className="flex -space-x-2 overflow-hidden">
              {task.assignedTo?.map((u) => (
                <div key={u._id} title={u.name} className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white uppercase">
                  {u.name.charAt(0)}
                </div>
              ))}
            </div>
            <span className="text-xs text-slate-400 font-medium">{task.assignedTo?.length || 0} Members</span>
          </div>
          <h3 className={`text-xl font-bold ${isOverdue ? 'text-red-900' : 'text-slate-900'}`}>{task.title}</h3>
          <p className="text-slate-500 mt-2 text-sm leading-relaxed line-clamp-2">{task.description}</p>

          <div className="flex flex-wrap gap-2 mt-4 text-[10px] font-bold">
            {task.assignedTo?.map(u => (
              <span key={u._id} className="bg-white border border-slate-100 text-slate-600 px-2 py-0.5 rounded-md shadow-sm">
                {u.name}
              </span>
            ))}
          </div>

          <div className="flex items-center mt-5 text-[10px] font-black text-slate-400 space-x-6">
            <span className={`flex items-center ${isOverdue ? 'text-red-500' : ''}`}>
              <svg className="w-3.5 h-3.5 mr-1.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {new Date(task.dueDate).toLocaleString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDelete(task._id)}
          className="ml-4 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
