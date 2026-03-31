import TaskCard from './TaskCard';

function SkeletonCard() {
    return (
        <div className="skeleton-card">
            <div className="skeleton-row">
                <div className="skeleton-line medium" />
                <div className="skeleton-line badge" />
            </div>
            <div className="skeleton-line full" />
            <div className="skeleton-line short" />
        </div>
    );
}

function TaskList({ tasks, loading, error, onStatusChange, onDelete, onOpenForm }) {
    if (loading) {
        return (
            <div className="task-list">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                        <rect x="9" y="3" width="6" height="4" rx="1" />
                        <path d="M9 12h6M9 16h4" />
                    </svg>
                </div>
                <p className="empty-state-title">No tasks here yet.</p>
                <p className="empty-state-text">Get started by creating your first task.</p>
                <button className="empty-state-link" onClick={onOpenForm}>
                    Create your first task →
                </button>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onStatusChange={onStatusChange}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default TaskList;
