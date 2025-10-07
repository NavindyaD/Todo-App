const { getPool } = require('../config/database');

class TaskController {
  // Get the 5 most recent incomplete tasks
  static async getRecentTasks(req, res) {
    try {
      const pool = getPool();
      const [rows] = await pool.execute(
        'SELECT * FROM tasks WHERE completed = FALSE ORDER BY created_at DESC LIMIT 5'
      );
      
      res.json({
        success: true,
        data: rows,
        count: rows.length
      });
    } catch (error) {
      console.error('Error fetching tasks:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch tasks',
        message: error.message
      });
    }
  }

  // Create a new task
  static async createTask(req, res) {
    try {
      const { title, description } = req.body;
      
      // Validation
      if (!title || title.trim() === '') {
        return res.status(400).json({
          success: false,
          error: 'Title is required'
        });
      }

      const pool = getPool();
      const [result] = await pool.execute(
        'INSERT INTO tasks (title, description) VALUES (?, ?)',
        [title.trim(), description ? description.trim() : null]
      );

      // Fetch the created task
      const [newTask] = await pool.execute(
        'SELECT * FROM tasks WHERE id = ?',
        [result.insertId]
      );

      res.status(201).json({
        success: true,
        data: newTask[0],
        message: 'Task created successfully'
      });
    } catch (error) {
      console.error('Error creating task:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create task',
        message: error.message
      });
    }
  }

  // Mark a task as completed
  static async completeTask(req, res) {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'Valid task ID is required'
        });
      }

      const pool = getPool();
      const [result] = await pool.execute(
        'UPDATE tasks SET completed = TRUE WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          error: 'Task not found'
        });
      }

      res.json({
        success: true,
        message: 'Task marked as completed'
      });
    } catch (error) {
      console.error('Error completing task:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to complete task',
        message: error.message
      });
    }
  }

  // Get a specific task by ID
  static async getTaskById(req, res) {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'Valid task ID is required'
        });
      }

      const pool = getPool();
      const [rows] = await pool.execute(
        'SELECT * FROM tasks WHERE id = ?',
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Task not found'
        });
      }

      res.json({
        success: true,
        data: rows[0]
      });
    } catch (error) {
      console.error('Error fetching task:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch task',
        message: error.message
      });
    }
  }

  // Delete a task
  static async deleteTask(req, res) {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'Valid task ID is required'
        });
      }

      const pool = getPool();
      const [result] = await pool.execute(
        'DELETE FROM tasks WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          error: 'Task not found'
        });
      }

      res.json({
        success: true,
        message: 'Task deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting task:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete task',
        message: error.message
      });
    }
  }
}

module.exports = TaskController;
