import TaskCard from './TaskCard';

function SkeletonCard() {
    return (
        <div className="bg-white dark:bg-[#1A1A18] border border-[#E8E6E1] dark:border-[#2E2E2C] border-l-[3px] border-l-[#E8E6E1] dark:border-l-[#2E2E2C] rounded-lg px-5 py-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
                <div className="skeleton-shimmer rounded h-3.5 w-[65%]" />
                <div className="skeleton-shimmer rounded-full h-[18px] w-[60px]" />
            </div>
            <div className="skeleton-shimmer rounded h-3 w-full" />
            <div className="skeleton-shimmer rounded h-3 w-[40%]" />
        </div>
    );
}

function TaskList({ tasks, loading, onStatusChange, onDelete, onOpenForm }) {
    if (loading) {
        return (
            <div className="flex flex-col gap-3">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="text-center py-16 px-8 text-[#6B6A65] dark:text-[#8A8A84]">
                <div className="flex justify-center mb-4 opacity-40">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                        <rect x="9" y="3" width="6" height="4" rx="1" />
                        <path d="M9 12h6M9 16h4" />
                    </svg>
                </div>
                <p
                    style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    className="text-xl text-[#1A1A18] dark:text-[#F0EFE9] mb-1 font-normal"
                >
                    No tasks here yet.
                </p>
                <p className="text-sm mb-6">Get started by creating your first task.</p>
                <button
                    onClick={onOpenForm}
                    className="text-[#2563EB] dark:text-[#3B82F6] text-sm font-medium underline decoration-transparent hover:decoration-[#2563EB] dark:hover:decoration-[#3B82F6] transition-all"
                >
                    Create your first task →
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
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
