const authService = require('../services/authService');

async function register(req, res) {
  const { email, password } = req.validated.body;
  const result = await authService.register({ email, password });

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: result
  });
}

async function login(req, res) {
  const { email, password } = req.validated.body;
  const result = await authService.login({ email, password });

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: result
  });
}

module.exports = {
  register,
  login
};
