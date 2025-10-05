#!/bin/bash

# Script to start both backend and frontend servers
echo "Starting Task Manager Application..."

# Function to clean up background processes on exit
cleanup() {
  echo "Stopping all processes..."
  kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
  exit 0
}

# Trap SIGINT and SIGTERM to clean up
trap cleanup SIGINT SIGTERM

# Start backend server
echo "Starting backend server..."
cd backend
./start.sh &
BACKEND_PID=$!
cd ..

# Start frontend server
echo "Starting frontend server..."
cd frontend
./start.sh &
FRONTEND_PID=$!
cd ..

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"

echo "Task Manager is now running!"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID