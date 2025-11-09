import React, { useState } from 'react';
import './TaskControls.css';

interface TaskControlsProps {
  onStartTask: (duration: number) => void;
}

const TaskControls: React.FC<TaskControlsProps> = ({ onStartTask }) => {
  const [duration, setDuration] = useState(5000);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartTask(duration);
  };

  return (
    <div className="task-controls">
      <h2>Start New Task</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="duration">Duration (milliseconds):</label>
          <input
            type="number"
            id="duration"
            min="1000"
            max="60000"
            step="1000"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            required
          />
        </div>
        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            Start Task
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onStartTask(5000)}
          >
            Quick Start (5s)
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onStartTask(10000)}
          >
            Long Task (10s)
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskControls;

