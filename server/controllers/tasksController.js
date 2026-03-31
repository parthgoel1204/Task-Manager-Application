const pool = require('../db');

// Helper to wrap async routes
const tryCatch = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// GET /tasks - Fetch all tasks
exports.getTasks = tryCatch(async (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;
    let queryStr = 'SELECT * FROM tasks';
    const queryParams = [];

    if (status) {
        queryStr += ' WHERE status = $1';
        queryParams.push(status);
    }

    queryStr += ' ORDER BY created_at DESC';

    // Add pagination (optional bonus)
    const offset = (page - 1) * limit;
    queryStr += ` LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}`;
    queryParams.push(limit, offset);

    const { rows } = await pool.query(queryStr, queryParams);

    // Also get total count for pagination metadata
    let countQuery = 'SELECT COUNT(*) FROM tasks';
    const countParams = [];
    if (status) {
        countQuery += ' WHERE status = $1';
        countParams.push(status);
    }
    const countResult = await pool.query(countQuery, countParams);

    res.json({
        data: rows,
        meta: {
            total: parseInt(countResult.rows[0].count, 10),
            page: parseInt(page, 10),
            limit: parseInt(limit, 10)
        }
    });
});

// GET /tasks/:id - Single task
exports.getTaskById = tryCatch(async (req, res) => {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

    if (rows.length === 0) {
        return res.status(404).json({ error: 'Task not found' });
    }

    res.json(rows[0]);
});

// POST /tasks - Create a task
exports.createTask = tryCatch(async (req, res) => {
    const { title, description, status, due_date } = req.body;

    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    const validStatuses = ['TODO', 'IN_PROGRESS', 'DONE'];
    const safeStatus = validStatuses.includes(status) ? status : 'TODO';

    const queryStr = `
    INSERT INTO tasks (title, description, status, due_date)
    VALUES ($1, $2, $3::task_status, $4)
    RETURNING *;
  `;
    const values = [title, description, safeStatus, due_date];

    const { rows } = await pool.query(queryStr, values);
    res.status(201).json(rows[0]);
});

// PATCH /tasks/:id - Update task partially
exports.updateTask = tryCatch(async (req, res) => {
    const { id } = req.params;
    const { title, description, status, due_date } = req.body;

    // First check if task exists
    const check = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (check.rows.length === 0) {
        return res.status(404).json({ error: 'Task not found' });
    }

    // Validate enum status if provided
    if (status && !['TODO', 'IN_PROGRESS', 'DONE'].includes(status)) {
        return res.status(400).json({ error: 'Invalid status value' });
    }

    // Build dynamic update query
    const updates = [];
    const values = [];
    let paramIdx = 1;

    if (title !== undefined) {
        updates.push(`title = $${paramIdx++}`);
        values.push(title);
    }
    if (description !== undefined) {
        updates.push(`description = $${paramIdx++}`);
        values.push(description);
    }
    if (status !== undefined) {
        updates.push(`status = $${paramIdx++}`);
        values.push(status);
    }
    if (due_date !== undefined) {
        updates.push(`due_date = $${paramIdx++}`);
        values.push(due_date);
    }

    if (updates.length === 0) {
        return res.json(check.rows[0]); // No changes
    }

    values.push(id);
    const queryStr = `
    UPDATE tasks 
    SET ${updates.join(', ')} 
    WHERE id = $${paramIdx} 
    RETURNING *;
  `;

    const { rows } = await pool.query(queryStr, values);
    res.json(rows[0]);
});

// DELETE /tasks/:id - Delete a task
exports.deleteTask = tryCatch(async (req, res) => {
    const { id } = req.params;

    const { rowCount } = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);

    if (rowCount === 0) {
        return res.status(404).json({ error: 'Task not found' });
    }

    res.status(204).send();
});
