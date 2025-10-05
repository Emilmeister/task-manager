# Task Manager

A simplified Jira-like task management system built with Python (FastAPI) and React.

## Features

- User authentication (registration, login, JWT tokens)
- Task management (create, read, update, delete)
- Task assignment to users
- Task status tracking (To Do, In Progress, Done)
- Comments on tasks
- RESTful API

## Tech Stack

### Backend
- Python 3.9+
- FastAPI
- PostgreSQL
- SQLAlchemy
- Alembic (migrations)
- JWT for authentication

### Frontend
- React
- Axios
- React Router

## Prerequisites

- Python 3.9+
- Node.js 14+
- PostgreSQL 12+
- pip (Python package installer)
- npm (Node package manager)

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   Create a `.env` file in the backend directory with the following content:
   ```
   DATABASE_URL=postgresql://username:password@localhost/taskmanager
   SECRET_KEY=your-secret-key-here
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ```

5. Initialize the database:
   ```bash
   python init_db.py
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install Node dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Option 1: Using Start Scripts

To start both backend and frontend servers simultaneously:
```bash
./start.sh
```

### Option 2: Manual Start

#### Backend

1. Activate the virtual environment:
   ```bash
   cd backend
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Run the FastAPI server:
   ```bash
   python run.py
   ```

   The backend will be available at `http://localhost:8000`

#### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:3000`

## API Documentation

Once the backend is running, you can access the API documentation at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Project Structure

```
task-manager/
├── backend/
│   ├── alembic/           # Database migrations
│   ├── dependencies/      # FastAPI dependencies
│   ├── models/            # SQLAlchemy models
│   ├── routers/           # API routes
│   ├── schemas/           # Pydantic schemas
│   ├── utils/             # Utility functions
│   ├── database.py        # Database configuration
│   ├── main.py            # FastAPI application
│   ├── config.py          # Configuration settings
│   ├── run.py             # Application entry point
│   ├── init_db.py         # Database initialization
│   ├── requirements.txt   # Python dependencies
│   └── alembic.ini        # Alembic configuration
└── frontend/
    ├── public/            # Static files
    └── src/               # React source code
        ├── components/    # React components
        ├── services/      # API service classes
        └── index.js       # Entry point
```

## Development

### Database Migrations

To create a new migration:
```bash
cd backend
alembic revision --autogenerate -m "Migration message"
```

To apply migrations:
```bash
cd backend
alembic upgrade head
```

## Testing

To run backend tests:
```bash
cd backend
./run_tests.sh
```

Or manually:
```bash
cd backend
python -m pytest
```

## Deployment

For production deployment, you would typically:

1. Use a production WSGI server like Gunicorn for the backend
2. Build the React frontend for production:
   ```bash
   cd frontend
   npm run build
   ```
3. Serve the built frontend files with a web server like Nginx
4. Configure environment variables for production
5. Set up a reverse proxy to route API requests to the backend

## License

This project is licensed under the MIT License.