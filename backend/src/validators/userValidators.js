const { z } = require('zod');

const listUsersSchema = z.object({
  body: z.object({}),
  params: z.object({}),
  query: z.object({})
});

module.exports = {
  listUsersSchema
};
