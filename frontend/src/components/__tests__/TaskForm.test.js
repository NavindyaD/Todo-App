import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskForm from '../TaskForm';

describe('TaskForm', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('renders form elements', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    expect(screen.getByText('Create New Task')).toBeInTheDocument();
    expect(screen.getByLabelText('Task Title *')).toBeInTheDocument();
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create task/i })).toBeInTheDocument();
  });

  it('updates form fields when user types', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByLabelText('Task Title *');
    const descriptionInput = screen.getByLabelText('Description');
    
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'Test Description' } });
    
    expect(titleInput.value).toBe('Test Task');
    expect(descriptionInput.value).toBe('Test Description');
  });

  it('calls onSubmit with form data when submitted', async () => {
    mockOnSubmit.mockResolvedValue();
    
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByLabelText('Task Title *');
    const descriptionInput = screen.getByLabelText('Description');
    const submitButton = screen.getByRole('button', { name: /create task/i });
    
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'Test Description' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        title: 'Test Task',
        description: 'Test Description'
      });
    });
  });

  it('clears form after successful submission', async () => {
    mockOnSubmit.mockResolvedValue();
    
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByLabelText('Task Title *');
    const descriptionInput = screen.getByLabelText('Description');
    const submitButton = screen.getByRole('button', { name: /create task/i });
    
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'Test Description' } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(titleInput.value).toBe('');
      expect(descriptionInput.value).toBe('');
    });
  });

  it('disables submit button when title is empty', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const submitButton = screen.getByRole('button', { name: /create task/i });
    expect(submitButton).toBeDisabled();
  });

  it('disables submit button when title is only whitespace', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByLabelText('Task Title *');
    const submitButton = screen.getByRole('button', { name: /create task/i });
    
    fireEvent.change(titleInput, { target: { value: '   ' } });
    expect(submitButton).toBeDisabled();
  });

  it('shows loading state during submission', async () => {
    let resolveSubmit;
    const submitPromise = new Promise(resolve => {
      resolveSubmit = resolve;
    });
    mockOnSubmit.mockReturnValue(submitPromise);
    
    render(<TaskForm onSubmit={mockOnSubmit} />);
    
    const titleInput = screen.getByLabelText('Task Title *');
    const submitButton = screen.getByRole('button', { name: /create task/i });
    
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.click(submitButton);
    
    expect(screen.getByText('Creating...')).toBeInTheDocument();
    expect(submitButton).toBeDisabled();
    
    resolveSubmit();
    await waitFor(() => {
      expect(screen.queryByText('Creating...')).not.toBeInTheDocument();
    });
  });
});
