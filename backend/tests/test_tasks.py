import pytest
from fastapi.testclient import TestClient

from ..main import app

client = TestClient(app)

def test_create_task_unauthorized():
    response = client.post("/tasks/", json={
        "title": "Test Task",
        "description": "Test Description"
    })
    assert response.status_code == 401

def test_create_task(create_test_user, get_test_token):
    response = client.post("/tasks/", 
        json={
            "title": "Test Task",
            "description": "Test Description"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    assert response.status_code == 201
    assert response.json()["title"] == "Test Task"
    assert response.json()["description"] == "Test Description"

def test_get_tasks(create_test_user, get_test_token):
    # Create a task first
    client.post("/tasks/", 
        json={
            "title": "Test Task 1",
            "description": "Test Description 1"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    
    # Get all tasks
    response = client.get("/tasks/", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 200
    assert len(response.json()) >= 1

def test_get_task_by_id(create_test_user, get_test_token):
    # Create a task first
    response = client.post("/tasks/", 
        json={
            "title": "Test Task 2",
            "description": "Test Description 2"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    task_id = response.json()["id"]
    
    # Get task by ID
    response = client.get(f"/tasks/{task_id}", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 200
    assert response.json()["id"] == task_id

def test_update_task(create_test_user, get_test_token):
    # Create a task first
    response = client.post("/tasks/", 
        json={
            "title": "Original Task",
            "description": "Original Description"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    task_id = response.json()["id"]
    
    # Update the task
    response = client.put(f"/tasks/{task_id}",
        json={
            "title": "Updated Task",
            "description": "Updated Description"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    assert response.status_code == 200
    assert response.json()["title"] == "Updated Task"
    assert response.json()["description"] == "Updated Description"

def test_delete_task(create_test_user, get_test_token):
    # Create a task first
    response = client.post("/tasks/", 
        json={
            "title": "Task to Delete",
            "description": "Description"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    task_id = response.json()["id"]
    
    # Delete the task
    response = client.delete(f"/tasks/{task_id}", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 200
    
    # Try to get the deleted task
    response = client.get(f"/tasks/{task_id}", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 404