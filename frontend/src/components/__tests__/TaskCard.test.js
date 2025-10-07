import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskCard from '../TaskCard';

// Mock window.confirm
const mockConfirm = jest.fn();
Object.defineProperty(window, 'confirm', {
  value: mockConfirm,
  writable: true
});

describe('TaskCard', () => {
  const mockOnComplete = jest.fn();
  const mockOnDelete = jest.fn();
  const mockTask = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    created_at: '2023-01-01T12:00:00Z'
  };

  beforeEach(() => {
    mockOnComplete.mockClear();
    mockOnDelete.mockClear();
    mockConfirm.mockClear();
  });

  it('renders task information', () => {
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('renders task without description', () => {
    const taskWithoutDescription = { ...mockTask, description: null };
    
    render(<TaskCard task={taskWithoutDescription} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.queryByText('Test Description')).not.toBeInTheDocument();
  });

  it('calls onComplete when Done button is clicked', async () => {
    mockOnComplete.mockResolvedValue();
    
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    const doneButton = screen.getByText('Done');
    fireEvent.click(doneButton);
    
    await waitFor(() => {
      expect(mockOnComplete).toHaveBeenCalledWith(1);
    });
  });

  it('calls onDelete when Delete button is clicked and confirmed', async () => {
    mockConfirm.mockReturnValue(true);
    mockOnDelete.mockResolvedValue();
    
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);
    
    expect(mockConfirm).toHaveBeenCalledWith('Are you sure you want to delete this task?');
    
    await waitFor(() => {
      expect(mockOnDelete).toHaveBeenCalledWith(1);
    });
  });

  it('does not call onDelete when Delete button is clicked but not confirmed', async () => {
    mockConfirm.mockReturnValue(false);
    
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);
    
    expect(mockConfirm).toHaveBeenCalledWith('Are you sure you want to delete this task?');
    expect(mockOnDelete).not.toHaveBeenCalled();
  });

  it('shows loading state during completion', async () => {
    let resolveComplete;
    const completePromise = new Promise(resolve => {
      resolveComplete = resolve;
    });
    mockOnComplete.mockReturnValue(completePromise);
    
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    const doneButton = screen.getByText('Done');
    fireEvent.click(doneButton);
    
    expect(screen.getByText('Completing...')).toBeInTheDocument();
    expect(doneButton).toBeDisabled();
    
    resolveComplete();
    await waitFor(() => {
      expect(screen.queryByText('Completing...')).not.toBeInTheDocument();
    });
  });

  it('shows loading state during deletion', async () => {
    mockConfirm.mockReturnValue(true);
    let resolveDelete;
    const deletePromise = new Promise(resolve => {
      resolveDelete = resolve;
    });
    mockOnDelete.mockReturnValue(deletePromise);
    
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);
    
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();
    
    resolveDelete();
    await waitFor(() => {
      expect(screen.queryByText('Deleting...')).not.toBeInTheDocument();
    });
  });

  it('formats date correctly', () => {
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} onDelete={mockOnDelete} />);
    
    // The date should be formatted and displayed
    expect(screen.getByText(/Jan 1, 12:00 PM/)).toBeInTheDocument();
  });
});
