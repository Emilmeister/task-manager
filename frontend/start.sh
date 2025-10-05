#!/bin/bash

# Script to start the frontend server
echo "Starting Task Manager Frontend..."

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
  echo "Installing frontend dependencies..."
  npm install
fi

# Run the React development server
npm start