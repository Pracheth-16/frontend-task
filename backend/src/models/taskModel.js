const db = require('../config/db');

async function createTask({ title, description, status, ownerId }) {
  const result = await db.query(
    `INSERT INTO tasks (title, description, status, owner_id)
     VALUES ($1, $2, $3, $4)
     RETURNING id, title, description, status, owner_id, created_at, updated_at`,
    [title, description || null, status || 'todo', ownerId]
  );
  return result.rows[0];
}

async function listTasksByOwner(ownerId) {
  const result = await db.query(
    `SELECT id, title, description, status, owner_id, created_at, updated_at
     FROM tasks
     WHERE owner_id = $1
     ORDER BY created_at DESC`,
    [ownerId]
  );
  return result.rows;
}

async function listAllTasks() {
  const result = await db.query(
    `SELECT id, title, description, status, owner_id, created_at, updated_at
     FROM tasks
     ORDER BY created_at DESC`
  );
  return result.rows;
}

async function getTaskById(id) {
  const result = await db.query(
    `SELECT id, title, description, status, owner_id, created_at, updated_at
     FROM tasks
     WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function updateTask(id, updates) {
  const fields = [];
  const values = [];

  if (updates.title !== undefined) {
    fields.push(`title = $${fields.length + 1}`);
    values.push(updates.title);
  }

  if (updates.description !== undefined) {
    fields.push(`description = $${fields.length + 1}`);
    values.push(updates.description);
  }

  if (updates.status !== undefined) {
    fields.push(`status = $${fields.length + 1}`);
    values.push(updates.status);
  }

  if (!fields.length) {
    return null;
  }

  values.push(id);

  const result = await db.query(
    `UPDATE tasks
     SET ${fields.join(', ')}, updated_at = NOW()
     WHERE id = $${values.length}
     RETURNING id, title, description, status, owner_id, created_at, updated_at`,
    values
  );

  return result.rows[0] || null;
}

async function deleteTask(id) {
  const result = await db.query('DELETE FROM tasks WHERE id = $1 RETURNING id', [id]);
  return result.rows[0] || null;
}

module.exports = {
  createTask,
  listTasksByOwner,
  listAllTasks,
  getTaskById,
  updateTask,
  deleteTask
};
