import React, { useState, useEffect, useRef } from 'react';
import TaskList from './components/TaskList';
import TaskControls from './components/TaskControls';
import './App.css';

interface Task {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  message: string;
}

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  // Determine API and WebSocket URLs based on current location
  const getApiUrl = () => {
    // In development, webpack-dev-server proxies /api to backend
    // In production, same origin
    return '';
  };

  const getWsUrl = () => {
    // Check if we're on the dev server (port 3000) or production
    const isDev = window.location.port === '3000' && window.location.hostname === 'localhost';
    if (isDev) {
      return 'ws://localhost:3001/ws';
    }
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${protocol}//${window.location.host}/ws`;
  };

  useEffect(() => {
    // Connect to WebSocket
    const wsUrl = getWsUrl();
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('WebSocket connected');
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'tasks') {
        setTasks(data.data);
      } else if (data.type === 'taskUpdate') {
        setTasks((prevTasks) => {
          const updated = [...prevTasks];
          const index = updated.findIndex((t) => t.id === data.data.id);
          if (index >= 0) {
            updated[index] = data.data;
          } else {
            updated.push(data.data);
          }
          return updated;
        });
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      setIsConnected(false);
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
      // Attempt to reconnect after 3 seconds
      setTimeout(() => {
        if (!wsRef.current || wsRef.current.readyState === WebSocket.CLOSED) {
          // Reconnect logic handled by useEffect cleanup
        }
      }, 3000);
    };

    // Fetch initial tasks
    fetch(`${getApiUrl()}/api/tasks`)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error('Failed to fetch tasks:', err));

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const handleStartTask = async (duration: number) => {
    try {
      const response = await fetch(`${getApiUrl()}/api/tasks/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ duration }),
      });
      const data = await response.json();
      console.log('Task started:', data);
    } catch (error) {
      console.error('Failed to start task:', error);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await fetch(`${getApiUrl()}/api/tasks/${taskId}`, {
        method: 'DELETE',
      });
      setTasks((prevTasks) => prevTasks.filter((t) => t.id !== taskId));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Load Tester</h1>
        <div className="connection-status">
          <span className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}></span>
          <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
        </div>
      </header>
      <main className="app-main">
        <TaskControls onStartTask={handleStartTask} />
        <TaskList tasks={tasks} onDeleteTask={handleDeleteTask} />
      </main>
    </div>
  );
};

export default App;

