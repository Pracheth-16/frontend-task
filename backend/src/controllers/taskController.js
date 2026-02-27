const taskService = require('../services/taskService');

async function createTask(req, res) {
  const task = await taskService.createTask(req.validated.body, req.user);

  res.status(201).json({
    success: true,
    message: 'Task created',
    data: task
  });
}

async function listTasks(req, res) {
  const tasks = await taskService.listTasks(req.user);

  res.status(200).json({
    success: true,
    data: tasks
  });
}

async function getTask(req, res) {
  const taskId = req.validated.params.id;
  const task = await taskService.getTaskOrThrow(taskId);
  taskService.assertTaskOwnership(task, req.user);

  res.status(200).json({
    success: true,
    data: task
  });
}

async function updateTask(req, res) {
  const taskId = req.validated.params.id;
  const updatedTask = await taskService.updateTask(taskId, req.validated.body, req.user);

  res.status(200).json({
    success: true,
    message: 'Task updated',
    data: updatedTask
  });
}

async function deleteTask(req, res) {
  const taskId = req.validated.params.id;
  await taskService.deleteTask(taskId, req.user);

  res.status(200).json({
    success: true,
    message: 'Task deleted'
  });
}

module.exports = {
  createTask,
  listTasks,
  getTask,
  updateTask,
  deleteTask
};
