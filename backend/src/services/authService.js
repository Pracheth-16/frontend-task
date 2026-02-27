const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const userModel = require('../models/userModel');
const AppError = require('../utils/appError');

function buildToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

async function register({ email, password }) {
  const existing = await userModel.findByEmail(email);
  if (existing) {
    throw new AppError(409, 'Email already in use');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await userModel.createUser({ email, passwordHash, role: 'user' });
  const token = buildToken(user);

  return { user, token };
}

async function login({ email, password }) {
  const user = await userModel.findByEmail(email);
  if (!user) {
    throw new AppError(401, 'Invalid email or password');
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw new AppError(401, 'Invalid email or password');
  }

  const token = buildToken(user);

  return {
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      created_at: user.created_at
    },
    token
  };
}

module.exports = {
  register,
  login
};
