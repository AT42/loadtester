import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

interface Task {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  message: string;
}

interface TaskListProps {
  tasks: Task[];
  onDeleteTask: (taskId: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onDeleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="task-list">
        <h2>Tasks</h2>
        <p className="empty-message">No tasks yet. Start a new task to begin.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2>Tasks ({tasks.length})</h2>
      <div className="task-items">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onDelete={onDeleteTask} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;

