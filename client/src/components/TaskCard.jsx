import { useState, useEffect, useRef } from 'react';
import { Trash2 } from 'lucide-react';

const STATUS_CONFIG = {
    TODO: {
        label: 'To Do',
        badge: 'badge-todo',
        border: 'border-l-todo',
    },
    IN_PROGRESS: {
        label: 'In Progress',
        badge: 'badge-in-progress',
        border: 'border-l-in-progress',
    },
    DONE: {
        label: 'Done',
        badge: 'badge-done',
        border: 'border-l-done',
    },
};

function TaskCard({ task, onStatusChange, onDelete }) {
    const [deleting, setDeleting] = useState(false);
    const [confirmState, setConfirmState] = useState(false);
    const confirmTimerRef = useRef(null);

    const cfg = STATUS_CONFIG[task.status] || STATUS_CONFIG.TODO;

    const handleStatusChange = (e) => onStatusChange(task.id, e.target.value);

    const handleDeleteClick = () => {
        setConfirmState(true);
        clearTimeout(confirmTimerRef.current);
        confirmTimerRef.current = setTimeout(() => setConfirmState(false), 3000);
    };

    const handleConfirmDelete = () => {
        clearTimeout(confirmTimerRef.current);
        setDeleting(true);
        setTimeout(() => onDelete(task.id), 250);
    };

    const handleCancelDelete = () => {
        clearTimeout(confirmTimerRef.current);
        setConfirmState(false);
    };

    useEffect(() => () => clearTimeout(confirmTimerRef.current), []);

    const formatDate = (d) => {
        if (!d) return null;
        return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div
            className={`
        ${deleting ? 'card-deleting' : 'animate-fadeInUp'}
        bg-white dark:bg-[#1A1A18]
        border border-[#E8E6E1] dark:border-[#2E2E2C]
        border-l-[3px] ${cfg.border}
        rounded-lg px-5 py-4
        shadow-sm hover:shadow-md
        hover:-translate-y-px
        transition-all duration-150
      `}
        >
            {/* Top row: title + badge + select */}
            <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-[0.9375rem] font-semibold text-[#1A1A18] dark:text-[#F0EFE9] truncate">
                        {task.title}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[0.7rem] font-medium uppercase tracking-wide whitespace-nowrap flex-shrink-0 ${cfg.badge}`}>
                        {cfg.label}
                    </span>
                </div>
                <select
                    className="text-[0.8rem] font-medium px-2 py-1 rounded-md border border-[#E8E6E1] dark:border-[#2E2E2C] bg-[#F8F7F4] dark:bg-[#0F0F0E] text-[#1A1A18] dark:text-[#F0EFE9] cursor-pointer focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] transition-colors"
                    value={task.status}
                    onChange={handleStatusChange}
                >
                    <option value="TODO">To Do</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="DONE">Done</option>
                </select>
            </div>

            {/* Description */}
            {task.description && (
                <p className="text-sm text-[#6B6A65] dark:text-[#8A8A84] line-clamp-2 mb-3 leading-relaxed">
                    {task.description}
                </p>
            )}

            {/* Bottom row: meta + actions */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <div
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    className="flex items-center gap-4 text-[0.72rem] text-[#6B6A65] dark:text-[#8A8A84]"
                >
                    {task.due_date && (
                        <span className="flex items-center gap-1">
                            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="opacity-70 flex-shrink-0">
                                <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z" />
                            </svg>
                            <span className="text-[#D97706] dark:text-[#F59E0B] font-medium">{formatDate(task.due_date)}</span>
                        </span>
                    )}
                    {task.created_at && (
                        <span>Created {formatDate(task.created_at)}</span>
                    )}
                </div>

                {/* Delete */}
                <div className="flex items-center gap-1.5 flex-shrink-0">
                    {!confirmState ? (
                        <button
                            onClick={handleDeleteClick}
                            title="Delete task"
                            className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-[#E8E6E1] dark:border-[#2E2E2C] text-[#6B6A65] dark:text-[#8A8A84] hover:border-[#DC2626] hover:text-[#DC2626] hover:bg-red-50 dark:hover:bg-red-900/10 active:scale-95 transition-all duration-150"
                        >
                            <Trash2 size={12} />
                        </button>
                    ) : (
                        <div className="flex items-center gap-1.5">
                            <span className="text-[0.8rem] font-medium text-[#DC2626] dark:text-[#EF4444]">Sure?</span>
                            <button
                                onClick={handleConfirmDelete}
                                title="Confirm"
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-[#DC2626] dark:border-[#EF4444] text-[#DC2626] dark:text-[#EF4444] text-xs hover:bg-[#DC2626] dark:hover:bg-[#EF4444] hover:text-white transition-all duration-150"
                            >
                                ✓
                            </button>
                            <button
                                onClick={handleCancelDelete}
                                title="Cancel"
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-[#E8E6E1] dark:border-[#2E2E2C] text-[#6B6A65] dark:text-[#8A8A84] text-xs hover:bg-[#E8E6E1] dark:hover:bg-[#2E2E2C] transition-all duration-150"
                            >
                                ✕
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TaskCard;
