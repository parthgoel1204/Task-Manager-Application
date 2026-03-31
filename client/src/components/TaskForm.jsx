import { useState } from 'react';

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

    return (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && handleClose()}>
            <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <div className="modal-header">
                    <span className="modal-title" id="modal-title">New Task</span>
                    <button className="modal-close" onClick={handleClose} aria-label="Close">✕</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label" htmlFor="task-title">Title <span style={{ color: 'var(--danger)' }}>*</span></label>
                            <input
                                id="task-title"
                                className={`form-input${titleError ? ' error' : ''}`}
                                type="text"
                                placeholder="What needs to be done?"
                                value={title}
                                onChange={(e) => { setTitle(e.target.value); if (e.target.value) setTitleError(''); }}
                                autoFocus
                            />
                            {titleError && <p className="form-error">{titleError}</p>}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="task-desc">Description</label>
                            <textarea
                                id="task-desc"
                                className="form-textarea"
                                placeholder="Add more detail (optional)"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="task-status">Status</label>
                            <select
                                id="task-status"
                                className="form-select"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="TODO">To Do</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="DONE">Done</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="task-due">Due Date</label>
                            <input
                                id="task-due"
                                className="form-input"
                                type="datetime-local"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-ghost" onClick={handleClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                            {isSubmitting ? 'Creating…' : 'Create Task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TaskForm;
