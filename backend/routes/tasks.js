const express = require('express');
const router = express.Router();
const TaskController = require('../controllers/taskController');

// GET /api/tasks - Get the 5 most recent incomplete tasks
router.get('/', TaskController.getRecentTasks);

// POST /api/tasks - Create a new task
router.post('/', TaskController.createTask);

// PUT /api/tasks/:id/complete - Mark a task as completed
router.put('/:id/complete', TaskController.completeTask);

// GET /api/tasks/:id - Get a specific task
router.get('/:id', TaskController.getTaskById);

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', TaskController.deleteTask);

module.exports = router;
