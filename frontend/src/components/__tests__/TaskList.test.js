import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskList from '../TaskList';

describe('TaskList', () => {
  const mockOnComplete = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    mockOnComplete.mockClear();
    mockOnDelete.mockClear();
  });

  it('renders empty state when no tasks', () => {
    render(<TaskList tasks={[]} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('🎉 All caught up!')).toBeInTheDocument();
    expect(screen.getByText('You have no pending tasks. Create a new one to get started.')).toBeInTheDocument();
  });

  it('renders tasks when provided', () => {
    const tasks = [
      { id: 1, title: 'Task 1', description: 'Description 1', created_at: '2023-01-01T00:00:00Z' },
      { id: 2, title: 'Task 2', description: 'Description 2', created_at: '2023-01-02T00:00:00Z' }
    ];

    render(<TaskList tasks={tasks} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('Recent Tasks')).toBeInTheDocument();
    expect(screen.getByText('2 tasks')).toBeInTheDocument();
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });

  it('renders singular task count', () => {
    const tasks = [
      { id: 1, title: 'Task 1', description: 'Description 1', created_at: '2023-01-01T00:00:00Z' }
    ];

    render(<TaskList tasks={tasks} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('1 task')).toBeInTheDocument();
  });

  it('renders task cards with correct props', () => {
    const tasks = [
      { id: 1, title: 'Task 1', description: 'Description 1', created_at: '2023-01-01T00:00:00Z' }
    ];

    render(<TaskList tasks={tasks} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Description 1')).toBeInTheDocument();
  });
});
