const request = require('supertest');
const app = require('../server');
const { getPool } = require('../config/database');

// Mock the database connection
jest.mock('../config/database', () => ({
  getPool: jest.fn(() => ({
    execute: jest.fn()
  }))
}));

describe('TaskController', () => {
  let mockPool;

  beforeEach(() => {
    mockPool = {
      execute: jest.fn()
    };
    getPool.mockReturnValue(mockPool);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/tasks', () => {
    it('should return recent incomplete tasks', async () => {
      const mockTasks = [
        { id: 1, title: 'Task 1', description: 'Description 1', completed: false },
        { id: 2, title: 'Task 2', description: 'Description 2', completed: false }
      ];

      mockPool.execute.mockResolvedValueOnce([mockTasks]);

      const response = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual(mockTasks);
      expect(response.body.count).toBe(2);
      expect(mockPool.execute).toHaveBeenCalledWith(
        'SELECT * FROM tasks WHERE completed = FALSE ORDER BY created_at DESC LIMIT 5'
      );
    });

    it('should handle database errors', async () => {
      mockPool.execute.mockRejectedValueOnce(new Error('Database connection failed'));

      const response = await request(app)
        .get('/api/tasks')
        .expect(500);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Failed to fetch tasks');
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task successfully', async () => {
      const taskData = {
        title: 'New Task',
        description: 'New Description'
      };

      const mockInsertResult = { insertId: 1 };
      const mockTask = { id: 1, ...taskData, completed: false };

      mockPool.execute
        .mockResolvedValueOnce([mockInsertResult])
        .mockResolvedValueOnce([[mockTask]]);

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual(mockTask);
      expect(response.body.message).toBe('Task created successfully');
    });

    it('should return error for missing title', async () => {
      const taskData = {
        description: 'Description without title'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Title is required');
    });

    it('should return error for empty title', async () => {
      const taskData = {
        title: '   ',
        description: 'Description'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Title is required');
    });
  });

  describe('PUT /api/tasks/:id/complete', () => {
    it('should mark task as completed successfully', async () => {
      const taskId = 1;
      const mockResult = { affectedRows: 1 };

      mockPool.execute.mockResolvedValueOnce([mockResult]);

      const response = await request(app)
        .put(`/api/tasks/${taskId}/complete`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Task marked as completed');
      expect(mockPool.execute).toHaveBeenCalledWith(
        'UPDATE tasks SET completed = TRUE WHERE id = ?',
        [taskId]
      );
    });

    it('should return 404 for non-existent task', async () => {
      const taskId = 999;
      const mockResult = { affectedRows: 0 };

      mockPool.execute.mockResolvedValueOnce([mockResult]);

      const response = await request(app)
        .put(`/api/tasks/${taskId}/complete`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });

    it('should return error for invalid task ID', async () => {
      const response = await request(app)
        .put('/api/tasks/invalid/complete')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Valid task ID is required');
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should return specific task', async () => {
      const taskId = 1;
      const mockTask = { id: 1, title: 'Task 1', description: 'Description 1', completed: false };

      mockPool.execute.mockResolvedValueOnce([[mockTask]]);

      const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual(mockTask);
    });

    it('should return 404 for non-existent task', async () => {
      const taskId = 999;

      mockPool.execute.mockResolvedValueOnce([[]]);

      const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete task successfully', async () => {
      const taskId = 1;
      const mockResult = { affectedRows: 1 };

      mockPool.execute.mockResolvedValueOnce([mockResult]);

      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Task deleted successfully');
    });

    it('should return 404 for non-existent task', async () => {
      const taskId = 999;
      const mockResult = { affectedRows: 0 };

      mockPool.execute.mockResolvedValueOnce([mockResult]);

      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Task not found');
    });
  });
});
