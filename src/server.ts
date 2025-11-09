import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

const PORT = process.env.PORT || (process.env.NODE_ENV === 'production' ? 3000 : 3001);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Store active tasks
interface Task {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  message: string;
}

const tasks = new Map<string, Task>();

// WebSocket connection handler
wss.on('connection', (ws: WebSocket) => {
  console.log('Client connected');
  
  // Send current tasks to newly connected client
  const currentTasks = Array.from(tasks.values());
  ws.send(JSON.stringify({ type: 'tasks', data: currentTasks }));

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

// Broadcast task updates to all connected clients
function broadcastTaskUpdate(task: Task) {
  const message = JSON.stringify({ type: 'taskUpdate', data: task });
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

// Simulate async task execution
async function executeTask(taskId: string, duration: number = 5000) {
  const task = tasks.get(taskId);
  if (!task) return;

  task.status = 'running';
  task.progress = 0;
  task.message = 'Task started...';
  broadcastTaskUpdate(task);

  try {
    const steps = 10;
    const stepDuration = duration / steps;

    for (let i = 1; i <= steps; i++) {
      await new Promise((resolve) => setTimeout(resolve, stepDuration));
      task.progress = (i / steps) * 100;
      task.message = `Processing step ${i} of ${steps}...`;
      broadcastTaskUpdate(task);
    }

    task.status = 'completed';
    task.progress = 100;
    task.message = 'Task completed successfully!';
    broadcastTaskUpdate(task);
  } catch (error) {
    task.status = 'failed';
    task.message = `Task failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
    broadcastTaskUpdate(task);
  }
}

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/tasks', (req, res) => {
  res.json(Array.from(tasks.values()));
});

app.post('/api/tasks/start', (req, res) => {
  const { duration } = req.body;
  const taskId = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  const task: Task = {
    id: taskId,
    status: 'pending',
    progress: 0,
    message: 'Task queued...',
  };

  tasks.set(taskId, task);
  broadcastTaskUpdate(task);

  // Start async execution
  executeTask(taskId, duration || 5000);

  res.json({ taskId, message: 'Task started' });
});

app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  if (tasks.delete(id)) {
    res.json({ message: 'Task deleted' });
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
}

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

