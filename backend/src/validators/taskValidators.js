const { z } = require('zod');

const taskStatus = z.enum(['todo', 'in_progress', 'done']);

const createTaskSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1).max(120),
    description: z.string().trim().max(1000).optional(),
    status: taskStatus.optional()
  }),
  params: z.object({}),
  query: z.object({})
});

const updateTaskSchema = z.object({
  body: z
    .object({
      title: z.string().trim().min(1).max(120).optional(),
      description: z.string().trim().max(1000).nullable().optional(),
      status: taskStatus.optional()
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field is required'
    }),
  params: z.object({
    id: z.coerce.number().int().positive()
  }),
  query: z.object({})
});

const taskIdSchema = z.object({
  body: z.object({}),
  params: z.object({
    id: z.coerce.number().int().positive()
  }),
  query: z.object({})
});

module.exports = {
  createTaskSchema,
  updateTaskSchema,
  taskIdSchema
};
