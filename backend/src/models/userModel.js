const db = require('../config/db');

async function findByEmail(email) {
  const result = await db.query('SELECT id, email, password_hash, role, created_at FROM users WHERE email = $1', [email]);
  return result.rows[0] || null;
}

async function findById(id) {
  const result = await db.query('SELECT id, email, role, created_at FROM users WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function createUser({ email, passwordHash, role = 'user' }) {
  const result = await db.query(
    `INSERT INTO users (email, password_hash, role)
     VALUES ($1, $2, $3)
     RETURNING id, email, role, created_at`,
    [email, passwordHash, role]
  );
  return result.rows[0];
}

async function listUsers() {
  const result = await db.query('SELECT id, email, role, created_at FROM users ORDER BY created_at DESC');
  return result.rows;
}

module.exports = {
  findByEmail,
  findById,
  createUser,
  listUsers
};
