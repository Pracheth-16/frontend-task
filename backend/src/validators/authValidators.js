const { z } = require('zod');

const authBody = z.object({
  email: z.string().email('Must be a valid email').max(120),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password too long')
});

const registerSchema = z.object({
  body: authBody,
  params: z.object({}),
  query: z.object({})
});

const loginSchema = z.object({
  body: authBody,
  params: z.object({}),
  query: z.object({})
});

module.exports = {
  registerSchema,
  loginSchema
};
