# Load Tester

A full-stack load testing application with Express backend and React frontend, built with TypeScript. The application allows you to start async tasks from the frontend and monitor their real-time status updates via WebSocket connections.

## Quick Start

```bash
# Install dependencies
npm install

# Development mode (runs on localhost:3000)
npm run dev

# Production build
npm run build
NODE_ENV=production npm start
```

## Project Structure

```
loadtester/
├── src/                    # Backend source code
│   └── server.ts          # Express server with WebSocket support
├── frontend/              # Frontend source code
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.tsx        # Main React app
│   │   └── index.tsx      # React entry point
│   └── public/
│       └── index.html     # HTML template
├── dist/                  # Build output directory
│   ├── server.js         # Compiled backend
│   └── public/           # Compiled frontend
├── package.json          # Unified dependencies and scripts
├── tsconfig.json         # Base TypeScript config
├── tsconfig.backend.json # Backend TypeScript config
└── webpack.config.js     # Webpack configuration for frontend
```

## Features

- **Express Backend**: RESTful API with WebSocket support for real-time updates
- **React Frontend**: Modern UI with real-time task status monitoring
- **TypeScript**: Full type safety across the stack
- **WebSocket**: Real-time bidirectional communication
- **Async Tasks**: Simulated long-running tasks with progress tracking
- **Unified Build**: Single package.json for all dependencies

## Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)

## Installation

1. Install all dependencies:

```bash
npm install
```

## Development

### Run in Development Mode

Start both backend and frontend in development mode with hot-reload:

```bash
npm run dev
```

This will:
- Start the backend server on `http://localhost:3001` with hot-reload
- Start the frontend dev server on `http://localhost:3000` with hot-reload

The frontend will automatically proxy API requests to the backend.

### Run Backend Only

```bash
npm run dev:backend
```

### Run Frontend Only

```bash
npm run dev:frontend
```

## Building for Production

Build both backend and frontend:

```bash
npm run build
```

This will:
- Compile TypeScript backend code to `dist/server.js`
- Bundle React frontend to `dist/public/`

### Build Backend Only

```bash
npm run build:backend
```

### Build Frontend Only

```bash
npm run build:frontend
```

## Running Production Build

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
NODE_ENV=production npm start
```

The server will:
- Serve both the backend API and React frontend on `http://localhost:3000`
- All API endpoints are available at `/api/*`
- WebSocket connection is available at `/ws`

**Note**: In production mode, the Express server serves the frontend static files. The server automatically uses port 3000 in production mode (or the value of the `PORT` environment variable if set).

## API Endpoints

### GET `/api/health`
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET `/api/tasks`
Get all active tasks.

**Response:**
```json
[
  {
    "id": "task-1234567890-abc123",
    "status": "running",
    "progress": 50,
    "message": "Processing step 5 of 10..."
  }
]
```

### POST `/api/tasks/start`
Start a new async task.

**Request Body:**
```json
{
  "duration": 5000
}
```

**Response:**
```json
{
  "taskId": "task-1234567890-abc123",
  "message": "Task started"
}
```

### DELETE `/api/tasks/:id`
Delete a task by ID.

**Response:**
```json
{
  "message": "Task deleted"
}
```

## WebSocket Connection

The application uses WebSocket for real-time task updates.

**Connection URL:** `ws://localhost:3001/ws`

**Message Types:**

1. **Tasks Update** (from server):
```json
{
  "type": "tasks",
  "data": [/* array of tasks */]
}
```

2. **Task Update** (from server):
```json
{
  "type": "taskUpdate",
  "data": {
    "id": "task-1234567890-abc123",
    "status": "running",
    "progress": 50,
    "message": "Processing step 5 of 10..."
  }
}
```

## Usage

1. Start the application in development mode:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:3000`

3. Use the task controls to:
   - Enter a custom duration (in milliseconds)
   - Click "Start Task" to begin a new task
   - Use quick start buttons for common durations

4. Monitor tasks in real-time:
   - Tasks appear in the task list with live progress updates
   - Status indicators show: pending, running, completed, or failed
   - Progress bars update in real-time via WebSocket
   - Delete tasks using the × button

## Scripts

- `npm run build` - Build both backend and frontend for production
- `npm run build:backend` - Build only the backend
- `npm run build:frontend` - Build only the frontend
- `npm run dev` - Run both backend and frontend in development mode
- `npm run dev:backend` - Run only the backend in development mode
- `npm run dev:frontend` - Run only the frontend in development mode
- `npm start` - Run the production build
- `npm run clean` - Remove node_modules and dist directories

## Environment Variables

- `PORT` - Backend server port (default: 3001)
- `NODE_ENV` - Environment mode (development/production)

## Troubleshooting

### Port Already in Use

If port 3000 or 3001 is already in use, you can:

1. Kill the process using the port:
   ```bash
   # For macOS/Linux
   lsof -ti:3000 | xargs kill -9
   lsof -ti:3001 | xargs kill -9
   ```

2. Or change the ports in:
   - Backend: `src/server.ts` (PORT variable)
   - Frontend: `webpack.config.js` (devServer.port)

### WebSocket Connection Issues

- Ensure the backend server is running before the frontend
- Check browser console for connection errors
- Verify firewall settings allow WebSocket connections

### Build Errors

- Make sure all dependencies are installed: `npm install`
- Clear the dist directory: `rm -rf dist`
- Rebuild: `npm run build`

## License

ISC

