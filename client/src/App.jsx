import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import * as api from './api/tasks';
import Navbar from './components/Navbar';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ToastContainer, { useToast } from './components/Toast';
import './index.css';

// ─── Theme init (before first render so no flash) ─────────────────────────────
(function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  document.documentElement.classList.toggle('dark', theme === 'dark');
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

  useEffect(() => { fetchTasks(); }, [statusFilter]);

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
    setTasks((t) => t.map((tk) => (tk.id === id ? { ...tk, status: newStatus } : tk)));
    try {
      await api.updateTask(id, { status: newStatus });
      if (statusFilter && statusFilter !== newStatus) {
        setTasks((t) => t.filter((tk) => tk.id !== id));
      }
    } catch {
      setTasks(prev);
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

  const dueSoon = tasks.filter((t) => {
    if (!t.due_date || t.status === 'DONE') return false;
    const diff = new Date(t.due_date) - new Date();
    return diff > 0 && diff < 48 * 60 * 60 * 1000;
  }).length;

  return (
    <>
      <Navbar />

      <main className="max-w-[760px] mx-auto px-8 pb-20 pt-8 max-sm:px-5 max-sm:pt-5">
        {/* Page header */}
        <header className="mb-7">
          <h1
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            className="text-[2.25rem] max-sm:text-[1.75rem] font-normal tracking-tight text-[#1A1A18] dark:text-[#F0EFE9] leading-tight"
          >
            My Tasks
          </h1>
          <p className="text-sm text-[#6B6A65] dark:text-[#8A8A84] mt-1">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}
            {dueSoon > 0 ? ` · ${dueSoon} due soon` : ''}
          </p>
        </header>

        {/* Toolbar: filters + new task button */}
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          {/* Filter pill tabs */}
          <div className="flex gap-1 bg-white dark:bg-[#1A1A18] border border-[#E8E6E1] dark:border-[#2E2E2C] rounded-full px-1 py-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={`text-[0.8rem] font-medium px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all duration-150 ${statusFilter === f.value
                  ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                  : 'text-[#6B6A65] dark:text-[#8A8A84] hover:text-[#1A1A18] dark:hover:text-[#F0EFE9] hover:bg-[#E8E6E1]/60 dark:hover:bg-[#2E2E2C]/60'
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* New task button (desktop) */}
          <button
            onClick={() => setFormOpen(true)}
            className="btn-new-task-desktop inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#2563EB] dark:bg-[#3B82F6] hover:bg-[#1D4ED8] dark:hover:bg-[#60A5FA] rounded-lg active:scale-[0.97] transition-all whitespace-nowrap"
          >
            <Plus size={13} />
            New Task
          </button>
        </div>

        {/* Task list */}
        <TaskList
          tasks={tasks}
          loading={loading}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          onOpenForm={() => setFormOpen(true)}
        />
      </main>

      {/* FAB (mobile only) */}
      <button
        onClick={() => setFormOpen(true)}
        aria-label="New task"
        className="fab-mobile hidden fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-full bg-[#2563EB] dark:bg-[#3B82F6] text-white shadow-[0_4px_16px_rgba(37,99,235,0.5)] flex items-center justify-center text-2xl hover:bg-[#1D4ED8] hover:scale-105 active:scale-95 transition-all"
      >
        <Plus size={22} />
      </button>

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
