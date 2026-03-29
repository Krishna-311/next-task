'use client';

import React, { useState, useEffect } from "react";
import { getAllUsers, updateUserRole } from "../../services/userService";
import { createTask } from "../../services/taskService";
import { getCurrentUser, isAdmin } from "../../services/authService";

interface Member {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
}

interface LocalMember {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface TaskForm {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  dueDate: string;
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [localMembers, setLocalMembers] = useState<LocalMember[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem("members");
      if (saved) return JSON.parse(saved);
    }
    return [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskForm, setTaskForm] = useState<TaskForm>({ title: "", description: "", priority: "medium", dueDate: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const currentUser = getCurrentUser();
  const userIsAdmin = isAdmin();

  useEffect(() => { fetchMembers(); }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem("members", JSON.stringify(localMembers));
    }
  }, [localMembers]);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      setMembers(await getAllUsers());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch members");
    } finally {
      setLoading(false);
    }
  };

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Please enter a valid email");
      return;
    }
    if (editId) {
      setLocalMembers(localMembers.map(m => m.id === editId ? { ...m, name, email, role } : m));
      setEditId(null);
      setSuccess("Member updated successfully");
    } else {
      setLocalMembers([...localMembers, { id: Date.now(), name, email, role }]);
      setSuccess("Member added successfully");
    }
    setName("");
    setEmail("");
    setRole("");
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleEdit = (member: LocalMember) => {
    setName(member.name);
    setEmail(member.email);
    setRole(member.role);
    setEditId(member.id);
  };

  const handleDelete = (id: number) => {
    setLocalMembers(localMembers.filter(m => m.id !== id));
    setSuccess("Member deleted successfully");
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setRole("");
  };

  const handleRoleChange = async (userId: string, newRole: "user" | "admin") => {
    try {
      await updateUserRole(userId, newRole);
      setMembers(members.map(m => m._id === userId ? { ...m, role: newRole } : m));
      setSuccess("Role updated successfully");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update role");
    }
  };

  const handleAssignTask = (userId: string) => {
    setSelectedUser(userId);
    setShowTaskModal(true);
  };

  const handleTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    try {
      await createTask({ ...taskForm, assignedTo: selectedUser });
      setSuccess("Task assigned successfully");
      setShowTaskModal(false);
      setTaskForm({ title: "", description: "", priority: "medium", dueDate: "" });
      setSelectedUser(null);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to assign task");
    }
  };

  if (loading) return <p>Loading members...</p>;

  return (
    <div>
      <h2>Members</h2>
      {error && <div>{error}</div>}
      {success && <div>{success}</div>}

      <div>
        <h3>{editId ? "Edit Member" : "Add New Member"}</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name</label>
            <input type="text" placeholder="Enter name" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div>
            <label>Email</label>
            <input type="email" placeholder="Enter email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div>
            <label>Role</label>
            <select value={role} onChange={e => setRole(e.target.value)} required>
              <option value="">Select role</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="designer">Designer</option>
            </select>
          </div>
          <div>
            <button type="submit">{editId ? "Update" : "Add"}</button>
            {editId && <button type="button" onClick={handleCancelEdit}>Cancel</button>}
          </div>
        </form>
      </div>

      <div>
        <h3>Team Members (Local)</h3>
        {localMembers.length === 0 ? <p></p> : (
          <table border={1}>
            <thead>
              <tr>
                <td>ID</td>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {localMembers.map(member => (
                <tr key={member.id}>
                  <td>{member.id}</td>
                  <td>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.role}</td>
                  <td>
                    <button onClick={() => handleEdit(member)}>Edit</button>
                    <button onClick={() => handleDelete(member.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              {userIsAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {members.map(member => (
              <tr key={member._id}>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>
                  {userIsAdmin && member._id !== currentUser?._id ? (
                    <select value={member.role} onChange={e => handleRoleChange(member._id, e.target.value as "user" | "admin")}>
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  ) : (
                    <span>{member.role}</span>
                  )}
                </td>
                <td>{new Date(member.createdAt).toLocaleDateString()}</td>
                {userIsAdmin && (
                  <td>
                    {member._id !== currentUser?._id && (
                      <button onClick={() => handleAssignTask(member._id)}>Assign Task</button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showTaskModal && (
        <div>
          <form onSubmit={handleTaskSubmit}>
            <div>
              <label>Title</label>
              <input type="text" value={taskForm.title} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })} required placeholder="Enter task title" />
            </div>
            <div>
              <label>Description</label>
              <textarea value={taskForm.description} onChange={e => setTaskForm({ ...taskForm, description: e.target.value })} required rows={4} placeholder="Enter task description" />
            </div>
            <div>
              <label>Priority</label>
              <select value={taskForm.priority} onChange={e => setTaskForm({ ...taskForm, priority: e.target.value as "low" | "medium" | "high" })}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label>Due Date (Optional)</label>
              <input type="date" value={taskForm.dueDate} onChange={e => setTaskForm({ ...taskForm, dueDate: e.target.value })} />
            </div>
            <div>
              <button type="button" onClick={() => { setShowTaskModal(false); setSelectedUser(null); setTaskForm({ title: "", description: "", priority: "medium", dueDate: "" }); }}>Cancel</button>
              <button type="submit">Assign Task</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
