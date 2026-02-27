const express = require('express');
const catchAsync = require('../utils/catchAsync');
const validate = require('../middlewares/validate');
const { requireAuth } = require('../middlewares/auth');
const taskController = require('../controllers/taskController');
const { createTaskSchema, updateTaskSchema, taskIdSchema } = require('../validators/taskValidators');

const router = express.Router();

router.use(requireAuth);

router.get('/', catchAsync(taskController.listTasks));
router.post('/', validate(createTaskSchema), catchAsync(taskController.createTask));
router.get('/:id', validate(taskIdSchema), catchAsync(taskController.getTask));
router.patch('/:id', validate(updateTaskSchema), catchAsync(taskController.updateTask));
router.delete('/:id', validate(taskIdSchema), catchAsync(taskController.deleteTask));

module.exports = router;
