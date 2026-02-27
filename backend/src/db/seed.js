const bcrypt = require('bcryptjs');
const db = require('../config/db');

async function seed() {
  const adminEmail = 'admin@example.com';
  const adminPassword = 'Admin@12345';

  const existing = await db.query('SELECT id FROM users WHERE email = $1', [adminEmail]);
  if (existing.rowCount > 0) {
    console.log('Admin user already exists, skipping seed.');
    process.exit(0);
  }

  const hash = await bcrypt.hash(adminPassword, 12);

  await db.query(
    `INSERT INTO users (email, password_hash, role)
     VALUES ($1, $2, 'admin')`,
    [adminEmail, hash]
  );

  console.log('Seed complete. Admin credentials: admin@example.com / Admin@12345');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
