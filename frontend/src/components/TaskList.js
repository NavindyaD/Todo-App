import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, onComplete, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>🎉 All caught up!</h3>
          <p>You have no pending tasks. Create a new one to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tasks-container">
      <div className="tasks-grid">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={onComplete}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
