'use client';

import { useState, useEffect } from "react";
import { getAllUsers } from "../../services/userService";
import { createTask, getAllTasks, deleteTask } from "../../services/taskService";
import { getCurrentUser, isAdmin } from "../../services/authService";

interface Member {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface TaskItem {
  _id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "completed";
  dueDate?: string;
  assignedTo: { _id: string; name: string; email: string };
  assignedBy: { _id: string; name: string; email: string };
  createdAt: string;
}

interface TaskProps {
  widgetId?: string;
}

const Task: React.FC<TaskProps> = ({ widgetId }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [dueDate, setDueDate] = useState("");
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [availableMembers, setAvailableMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const currentUser = getCurrentUser();
  const userIsAdmin = isAdmin();

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const localMembersData = localStorage.getItem("members");
      const localMembers = localMembersData ? JSON.parse(localMembersData) : [];
      const formattedLocalMembers: Member[] = localMembers.map((m: any) => ({
        _id: `local_${m.id}`,
        name: m.name,
        email: m.email,
        role: m.role,
      }));

      let apiMembers: Member[] = [];
      try {
        apiMembers = await getAllUsers();
      } catch (err) {
        console.log("Could not fetch API members, using only local members");
      }

      if (currentUser) {
        const currentUserExists = apiMembers.some(m => m._id === currentUser._id) ||
                                  formattedLocalMembers.some(m => m.email === currentUser.email);
        if (!currentUserExists) {
          apiMembers.push({
            _id: currentUser._id,
            name: currentUser.name,
            email: currentUser.email,
            role: currentUser.role,
          });
        }
      }

      setAvailableMembers([...apiMembers, ...formattedLocalMembers]);

      if (userIsAdmin) {
        try {
          setTasks(await getAllTasks());
        } catch (err) {
          console.log("Could not fetch tasks");
        }
      }
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required");
      return;
    }
    if (selectedMembers.length === 0) {
      setError("Please select at least one member");
      return;
    }

    try {
      const taskPromises = selectedMembers.map((memberId) => {
        if (memberId.startsWith('local_')) return Promise.resolve();
        return createTask({
          title,
          description,
          priority,
          dueDate: dueDate || undefined,
          assignedTo: memberId,
        });
      });

      await Promise.all(taskPromises);
      setSuccess(`Task assigned to ${selectedMembers.length} member(s) successfully`);
      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueDate("");
      setSelectedMembers([]);

      if (userIsAdmin) {
        try {
          setTasks(await getAllTasks());
        } catch (err) {
          console.log("Could not refresh tasks");
        }
      }
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create task");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t._id !== id));
      setSuccess("Task deleted successfully");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete task");
    }
  };

  const handleMemberToggle = (memberId: string) => {
    if (selectedMembers.includes(memberId)) {
      setSelectedMembers(selectedMembers.filter((id) => id !== memberId));
    } else {
      setSelectedMembers([...selectedMembers, memberId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedMembers.length === availableMembers.length) {
      setSelectedMembers([]);
    } else {
      setSelectedMembers(availableMembers.map((m) => m._id));
    }
  };

  if (loading) return <div><p>Loading tasks...</p></div>;

  return (
    <div>
      <h2>Tasks</h2>
      {error && <div>{error}</div>}
      {success && <div>{success}</div>}

      <div>
        <h3>Create New Task</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Enter task title" />
          </div>
          <div>
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows={3} placeholder="Enter task description" />
          </div>
          <div>
            <div>
              <label>Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label>Due Date (Optional)</label>
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </div>
          </div>
          <div>
            <div>
              <label>Assign to Members</label>
              <button type="button" onClick={handleSelectAll}>
                {selectedMembers.length === availableMembers.length ? "Deselect All" : "Select All"}
              </button>
            </div>
            {availableMembers.length === 0 ? (
              <p>No members available. Add members in the Members page.</p>
            ) : (
              <div>
                {availableMembers.map((member) => (
                  <label key={member._id}>
                    <input type="checkbox" checked={selectedMembers.includes(member._id)} onChange={() => handleMemberToggle(member._id)} />
                    <div>
                      <div>{member.name}</div>
                      <div>{member.role}</div>
                    </div>
                  </label>
                ))}
              </div>
            )}
            {selectedMembers.length > 0 && <p>{selectedMembers.length} member(s) selected</p>}
          </div>
          <button type="submit">Create Task</button>
        </form>
      </div>

      <div>
        <h3>All Tasks</h3>
        {tasks.length === 0 ? (
          <p>No tasks created yet</p>
        ) : (
          <div>
            {tasks.map((task) => (
              <div key={task._id}>
                <div>
                  <div>
                    <h4>{task.title}</h4>
                    <span>{task.priority}</span>
                  </div>
                  <button onClick={() => handleDelete(task._id)}>Delete</button>
                </div>
                <p>{task.description}</p>
                <div>
                  {task.dueDate && (
                    <div>
                      <strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}
                  <div>
                    <strong>Status:</strong> {task.status}
                  </div>
                  <div>
                    <strong>Assigned to:</strong> {task.assignedTo ? task.assignedTo.name : "Unassigned"}
                  </div>
                  <div>
                    <strong>Created:</strong> {new Date(task.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Task;
