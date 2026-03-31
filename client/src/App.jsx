import { useState, useEffect } from 'react';
import * as api from './api/tasks';
import Navbar from './components/Navbar';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ToastContainer, { useToast } from './components/Toast';
import './index.css';

// Initialise dark mode before first render (no flash)
(function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute(
    'data-theme',
    saved || (prefersDark ? 'dark' : 'light')
  );
})();

const FILTERS = [
  { label: 'All', value: '' },
  { label: 'To Do', value: 'TODO' },
  { label: 'In Progress', value: 'IN_PROGRESS' },
  { label: 'Done', value: 'DONE' },
];

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const { toasts, addToast } = useToast();

  // Rerender navbar icon when theme changes
  const [, rerender] = useState(0);

  useEffect(() => {
    fetchTasks();
  }, [statusFilter]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await api.getTasks(statusFilter);
      setTasks(data.data || []);
    } catch {
      addToast('Failed to load tasks. Is the server running?', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await api.createTask(taskData);
      setTasks((prev) => [newTask, ...prev]);
      addToast('Task created!', 'success');
    } catch {
      addToast('Failed to create task.', 'error');
      throw new Error('create failed');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    const prev = [...tasks];
    // Optimistic update
    setTasks((t) => t.map((tk) => (tk.id === id ? { ...tk, status: newStatus } : tk)));
    try {
      await api.updateTask(id, { status: newStatus });
      // If filtered, remove from view if status no longer matches
      if (statusFilter && statusFilter !== newStatus) {
        setTasks((t) => t.filter((tk) => tk.id !== id));
      }
    } catch {
      setTasks(prev); // revert
      addToast('Failed to update status.', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks((t) => t.filter((tk) => tk.id !== id));
    } catch {
      addToast('Failed to delete task.', 'error');
    }
  };

  // Meta counts
  const dueSoon = tasks.filter((t) => {
    if (!t.due_date || t.status === 'DONE') return false;
    const diff = new Date(t.due_date) - new Date();
    return diff > 0 && diff < 48 * 60 * 60 * 1000;
  }).length;

  const openForm = () => setFormOpen(true);

  return (
    <>
      <Navbar onOpenForm={openForm} />

      <main className="main-content">
        <header className="page-header">
          <h1 className="page-title">My Tasks</h1>
          <p className="page-subtitle">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}
            {dueSoon > 0 ? ` · ${dueSoon} due soon` : ''}
          </p>
        </header>

        <div className="toolbar">
          <div className="filter-tabs" role="tablist">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={statusFilter === f.value}
                className={`filter-tab${statusFilter === f.value ? ' active' : ''}`}
                onClick={() => setStatusFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button className="btn-new-task" onClick={openForm}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            New Task
          </button>
        </div>

        <TaskList
          tasks={tasks}
          loading={loading}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          onOpenForm={openForm}
        />
      </main>

      {/* FAB for mobile */}
      <button className="fab" onClick={openForm} aria-label="New task">＋</button>

      <TaskForm
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleCreateTask}
      />

      <ToastContainer toasts={toasts} />
    </>
  );
}

export default App;
