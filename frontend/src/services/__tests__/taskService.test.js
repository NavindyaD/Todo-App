import axios from 'axios';
import { taskService } from '../taskService';

// Mock axios
jest.mock('axios');
const mockedAxios = axios;

describe('taskService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getTasks', () => {
    it('should fetch tasks successfully', async () => {
      const mockTasks = [
        { id: 1, title: 'Task 1', description: 'Description 1', completed: false },
        { id: 2, title: 'Task 2', description: 'Description 2', completed: false }
      ];

      mockedAxios.create.mockReturnValue({
        get: jest.fn().mockResolvedValue({ data: { data: mockTasks } }),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      const result = await taskService.getTasks();
      expect(result).toEqual(mockTasks);
    });

    it('should handle errors when fetching tasks', async () => {
      mockedAxios.create.mockReturnValue({
        get: jest.fn().mockRejectedValue(new Error('Network error')),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      await expect(taskService.getTasks()).rejects.toThrow('Network error');
    });
  });

  describe('createTask', () => {
    it('should create task successfully', async () => {
      const taskData = { title: 'New Task', description: 'New Description' };
      const mockResponse = { data: { id: 1, ...taskData, completed: false } };

      mockedAxios.create.mockReturnValue({
        post: jest.fn().mockResolvedValue(mockResponse),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      const result = await taskService.createTask(taskData);
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle errors when creating task', async () => {
      const taskData = { title: 'New Task', description: 'New Description' };

      mockedAxios.create.mockReturnValue({
        post: jest.fn().mockRejectedValue(new Error('Server error')),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      await expect(taskService.createTask(taskData)).rejects.toThrow('Server error');
    });
  });

  describe('completeTask', () => {
    it('should complete task successfully', async () => {
      const taskId = 1;

      mockedAxios.create.mockReturnValue({
        put: jest.fn().mockResolvedValue({ data: { success: true } }),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      await taskService.completeTask(taskId);
      expect(mockedAxios.create().put).toHaveBeenCalledWith(`/tasks/${taskId}/complete`);
    });

    it('should handle errors when completing task', async () => {
      const taskId = 1;

      mockedAxios.create.mockReturnValue({
        put: jest.fn().mockRejectedValue(new Error('Server error')),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      await expect(taskService.completeTask(taskId)).rejects.toThrow('Server error');
    });
  });

  describe('getTaskById', () => {
    it('should fetch specific task successfully', async () => {
      const taskId = 1;
      const mockTask = { id: 1, title: 'Task 1', description: 'Description 1', completed: false };

      mockedAxios.create.mockReturnValue({
        get: jest.fn().mockResolvedValue({ data: { data: mockTask } }),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      const result = await taskService.getTaskById(taskId);
      expect(result).toEqual(mockTask);
    });
  });

  describe('deleteTask', () => {
    it('should delete task successfully', async () => {
      const taskId = 1;

      mockedAxios.create.mockReturnValue({
        delete: jest.fn().mockResolvedValue({ data: { success: true } }),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      await taskService.deleteTask(taskId);
      expect(mockedAxios.create().delete).toHaveBeenCalledWith(`/tasks/${taskId}`);
    });

    it('should handle errors when deleting task', async () => {
      const taskId = 1;

      mockedAxios.create.mockReturnValue({
        delete: jest.fn().mockRejectedValue(new Error('Server error')),
        interceptors: {
          request: { use: jest.fn() },
          response: { use: jest.fn() }
        }
      });

      await expect(taskService.deleteTask(taskId)).rejects.toThrow('Server error');
    });
  });
});
