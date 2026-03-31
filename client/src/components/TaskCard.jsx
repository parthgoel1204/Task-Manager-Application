import { useState, useEffect, useRef } from 'react';

function TaskCard({ task, onStatusChange, onDelete }) {
    const [deleting, setDeleting] = useState(false);
    const [confirmState, setConfirmState] = useState(false); // inline delete confirm
    const confirmTimerRef = useRef(null);

    const statusClass = {
        TODO: 'status-todo',
        IN_PROGRESS: 'status-in-progress',
        DONE: 'status-done',
    }[task.status] || 'status-todo';

    const badgeClass = {
        TODO: 'todo',
        IN_PROGRESS: 'in-progress',
        DONE: 'done',
    }[task.status] || 'todo';

    const badgeLabel = {
        TODO: 'To Do',
        IN_PROGRESS: 'In Progress',
        DONE: 'Done',
    }[task.status] || task.status;

    const handleStatusChange = (e) => {
        onStatusChange(task.id, e.target.value);
    };

    const handleDeleteClick = () => {
        setConfirmState(true);
        clearTimeout(confirmTimerRef.current);
        confirmTimerRef.current = setTimeout(() => setConfirmState(false), 3000);
    };

    const handleConfirmDelete = () => {
        clearTimeout(confirmTimerRef.current);
        setDeleting(true);
        // Allow animation before removal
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
        <div className={`task-card ${statusClass}${deleting ? ' deleting' : ''}`}>
            <div className="task-card-top">
                <div className="task-card-title-row">
                    <span className="task-title">{task.title}</span>
                    <span className={`status-badge ${badgeClass}`}>{badgeLabel}</span>
                </div>
                <select
                    className="status-select"
                    value={task.status}
                    onChange={handleStatusChange}
                >
                    <option value="TODO">To Do</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="DONE">Done</option>
                </select>
            </div>

            {task.description && (
                <p className="task-description">{task.description}</p>
            )}

            <div className="task-card-bottom">
                <div className="task-meta">
                    {task.due_date && (
                        <span className="task-meta-item">
                            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z" />
                            </svg>
                            {formatDate(task.due_date)}
                        </span>
                    )}
                    <span className="task-meta-item">
                        Created {formatDate(task.created_at)}
                    </span>
                </div>

                <div className="task-actions">
                    {!confirmState ? (
                        <button
                            className="btn-icon danger"
                            onClick={handleDeleteClick}
                            title="Delete task"
                        >
                            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
                                <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z" />
                            </svg>
                        </button>
                    ) : (
                        <div className="delete-confirm">
                            <span className="delete-confirm-label">Sure?</span>
                            <button className="delete-confirm-btn confirm" onClick={handleConfirmDelete} title="Confirm">✓</button>
                            <button className="delete-confirm-btn cancel" onClick={handleCancelDelete} title="Cancel">✕</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TaskCard;
