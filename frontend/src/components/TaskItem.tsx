import React from 'react';
import './TaskItem.css';

interface Task {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  message: string;
}

interface TaskItemProps {
  task: Task;
  onDelete: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onDelete }) => {
  const getStatusColor = () => {
    switch (task.status) {
      case 'pending':
        return '#ffa500';
      case 'running':
        return '#2196f3';
      case 'completed':
        return '#4caf50';
      case 'failed':
        return '#f44336';
      default:
        return '#757575';
    }
  };

  return (
    <div className="task-item">
      <div className="task-header">
        <div className="task-id">{task.id}</div>
        <div className="task-status" style={{ color: getStatusColor() }}>
          {task.status.toUpperCase()}
        </div>
        <button
          className="btn-delete"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          ×
        </button>
      </div>
      <div className="task-progress">
        <div className="progress-bar-container">
          <div
            className="progress-bar"
            style={{
              width: `${task.progress}%`,
              backgroundColor: getStatusColor(),
            }}
          />
        </div>
        <div className="progress-text">{Math.round(task.progress)}%</div>
      </div>
      <div className="task-message">{task.message}</div>
    </div>
  );
};

export default TaskItem;

