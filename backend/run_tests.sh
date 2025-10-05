#!/bin/bash

# Script to run backend tests
echo "Running Task Manager Backend Tests..."

# Activate virtual environment
source venv/bin/activate

# Run tests with coverage
python -m pytest --cov=. --cov-report=html --cov-report=term

echo "Tests completed!"