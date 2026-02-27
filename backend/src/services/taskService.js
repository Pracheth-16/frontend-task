const taskModel = require('../models/taskModel');
const AppError = require('../utils/appError');

async function createTask(input, user) {
  return taskModel.createTask({
    title: input.title,
    description: input.description,
    status: input.status,
    ownerId: user.sub
  });
}

async function listTasks(user) {
  if (user.role === 'admin') {
    return taskModel.listAllTasks();
  }
  return taskModel.listTasksByOwner(user.sub);
}

async function getTaskOrThrow(taskId) {
  const task = await taskModel.getTaskById(taskId);
  if (!task) {
    throw new AppError(404, 'Task not found');
  }
  return task;
}

function assertTaskOwnership(task, user) {
  const isOwner = task.owner_id === user.sub;
  const isAdmin = user.role === 'admin';
  if (!isOwner && !isAdmin) {
    throw new AppError(403, 'Not allowed to access this task');
  }
}

async function updateTask(taskId, updates, user) {
  const task = await getTaskOrThrow(taskId);
  assertTaskOwnership(task, user);

  const updated = await taskModel.updateTask(taskId, updates);
  if (!updated) {
    throw new AppError(400, 'No valid fields provided for update');
  }
  return updated;
}

async function deleteTask(taskId, user) {
  const task = await getTaskOrThrow(taskId);
  assertTaskOwnership(task, user);

  await taskModel.deleteTask(taskId);
}

module.exports = {
  createTask,
  listTasks,
  getTaskOrThrow,
  updateTask,
  deleteTask,
  assertTaskOwnership
};
