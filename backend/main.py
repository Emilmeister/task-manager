from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import users, tasks, auth, comments

app = FastAPI(
    title="Task Manager API",
    description="A simplified Jira-like task management system",
    version="1.0.0"
)

# CORS middleware to allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(users.router, prefix="/users", tags=["Users"])
app.include_router(tasks.router, prefix="/tasks", tags=["Tasks"])
app.include_router(comments.router, prefix="/comments", tags=["Comments"])

@app.get("/")
async def root():
    return {"message": "Welcome to the Task Manager API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}