const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const getTasks = async (status) => {
    const url = status ? `${API_URL}/tasks?status=${status}` : `${API_URL}/tasks`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return res.json();
};

export const getTaskById = async (id) => {
    const res = await fetch(`${API_URL}/tasks/${id}`);
    if (!res.ok) throw new Error('Failed to fetch task');
    return res.json();
};

export const createTask = async (taskData) => {
    const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
    });
    if (!res.ok) throw new Error('Failed to create task');
    return res.json();
};

export const updateTask = async (id, taskData) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
    });
    if (!res.ok) throw new Error('Failed to update task');
    return res.json();
};

export const deleteTask = async (id) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete task');
    return true;
};
