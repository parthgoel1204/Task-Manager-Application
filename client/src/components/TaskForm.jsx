import { useState } from 'react';
import { X } from 'lucide-react';

function TaskForm({ isOpen, onClose, onSubmit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('TODO');
    const [dueDate, setDueDate] = useState('');
    const [titleError, setTitleError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleClose = () => {
        setTitle(''); setDescription(''); setStatus('TODO'); setDueDate(''); setTitleError('');
        onClose();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) { setTitleError('Title is required.'); return; }
        setTitleError('');
        setIsSubmitting(true);
        try {
            await onSubmit({ title: title.trim(), description, status, due_date: dueDate || null });
            handleClose();
        } catch {
            // Error handled by parent toast
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputBase = "w-full px-3 py-2.5 rounded-md border bg-[#F8F7F4] dark:bg-[#0F0F0E] text-[#1A1A18] dark:text-[#F0EFE9] text-[0.9rem] outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:focus:ring-[#3B82F6]/20 focus:border-[#2563EB] dark:focus:border-[#3B82F6] transition-all";
    const inputBorder = "border-[#E8E6E1] dark:border-[#2E2E2C]";
    const labelBase = "block text-[0.78rem] font-medium uppercase tracking-widest text-[#6B6A65] dark:text-[#8A8A84] mb-1.5";

    return (
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] flex items-center justify-center p-4 animate-fadeIn modal-backdrop-mobile"
            onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
            <div className="bg-white dark:bg-[#1A1A18] border border-[#E8E6E1] dark:border-[#2E2E2C] rounded-xl w-full max-w-[420px] shadow-2xl animate-modalIn overflow-hidden modal-mobile">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E6E1] dark:border-[#2E2E2C]">
                    <span
                        style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                        className="text-xl text-[#1A1A18] dark:text-[#F0EFE9] font-normal"
                    >
                        New Task
                    </span>
                    <button
                        onClick={handleClose}
                        className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-[#E8E6E1] dark:border-[#2E2E2C] text-[#6B6A65] dark:text-[#8A8A84] hover:text-[#1A1A18] dark:hover:text-[#F0EFE9] hover:border-[#1A1A18] dark:hover:border-[#F0EFE9] transition-all"
                    >
                        <X size={14} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Body */}
                    <div className="px-6 py-5 flex flex-col gap-4">
                        {/* Title */}
                        <div>
                            <label className={labelBase}>
                                Title <span className="text-[#DC2626] dark:text-[#EF4444]">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="What needs to be done?"
                                value={title}
                                onChange={(e) => { setTitle(e.target.value); if (e.target.value) setTitleError(''); }}
                                autoFocus
                                className={`${inputBase} ${titleError ? 'border-[#DC2626] dark:border-[#EF4444]' : inputBorder}`}
                            />
                            {titleError && <p className="text-[0.8rem] text-[#DC2626] dark:text-[#EF4444] mt-1">{titleError}</p>}
                        </div>

                        {/* Description */}
                        <div>
                            <label className={labelBase}>Description</label>
                            <textarea
                                placeholder="Add more detail (optional)"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className={`${inputBase} ${inputBorder} resize-y min-h-[80px]`}
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className={labelBase}>Status</label>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className={`${inputBase} ${inputBorder} cursor-pointer`}
                            >
                                <option value="TODO">To Do</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="DONE">Done</option>
                            </select>
                        </div>

                        {/* Due Date */}
                        <div>
                            <label className={labelBase}>Due Date</label>
                            <input
                                type="datetime-local"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                className={`${inputBase} ${inputBorder} [color-scheme:light] dark:[color-scheme:dark]`}
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex gap-3 justify-end px-6 py-4 border-t border-[#E8E6E1] dark:border-[#2E2E2C]">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium border border-[#E8E6E1] dark:border-[#2E2E2C] text-[#6B6A65] dark:text-[#8A8A84] hover:text-[#1A1A18] dark:hover:text-[#F0EFE9] hover:border-[#1A1A18] dark:hover:border-[#F0EFE9] active:scale-95 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium bg-[#2563EB] dark:bg-[#3B82F6] text-white hover:bg-[#1D4ED8] dark:hover:bg-[#60A5FA] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all"
                        >
                            {isSubmitting ? 'Creating…' : 'Create Task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TaskForm;
