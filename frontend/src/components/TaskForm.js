import React, { useState } from 'react';

const TaskForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      return;
    }

    try {
      setIsSubmitting(true);
      await onSubmit(formData);
      setFormData({ title: '', description: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-task-section">
      <h2 className="add-task-title">Add a Task</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="form-input"
            placeholder="Title"
            required
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="form-input form-textarea"
            placeholder="Description"
            disabled={isSubmitting}
          />
        </div>
        
        <button
          type="submit"
          className="btn btn-primary add-btn"
          disabled={isSubmitting || !formData.title.trim()}
        >
          {isSubmitting ? (
            <>
              <div className="spinner-small"></div>
              Adding...
            </>
          ) : (
            'Add'
          )}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
