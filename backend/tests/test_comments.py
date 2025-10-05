import pytest
from fastapi.testclient import TestClient

from ..main import app

client = TestClient(app)

def test_create_comment_unauthorized():
    response = client.post("/comments/", json={
        "content": "Test Comment",
        "task_id": 1
    })
    assert response.status_code == 401

def test_create_and_get_comments(create_test_user, get_test_token):
    # First create a task
    response = client.post("/tasks/", 
        json={
            "title": "Task for Comments",
            "description": "Task Description"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    task_id = response.json()["id"]
    
    # Create a comment
    response = client.post("/comments/", 
        json={
            "content": "Test Comment",
            "task_id": task_id
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    assert response.status_code == 201
    assert response.json()["content"] == "Test Comment"
    assert response.json()["task_id"] == task_id
    comment_id = response.json()["id"]
    
    # Get comments for the task
    response = client.get(f"/comments/task/{task_id}", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 200
    assert len(response.json()) >= 1
    assert response.json()[0]["id"] == comment_id

def test_get_comment_by_id(create_test_user, get_test_token):
    # First create a task
    response = client.post("/tasks/", 
        json={
            "title": "Task for Comment",
            "description": "Task Description"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    task_id = response.json()["id"]
    
    # Create a comment
    response = client.post("/comments/", 
        json={
            "content": "Test Comment 2",
            "task_id": task_id
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    comment_id = response.json()["id"]
    
    # Get comment by ID
    response = client.get(f"/comments/{comment_id}", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 200
    assert response.json()["id"] == comment_id

def test_update_comment(create_test_user, get_test_token):
    # First create a task
    response = client.post("/tasks/", 
        json={
            "title": "Task for Comment Update",
            "description": "Task Description"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    task_id = response.json()["id"]
    
    # Create a comment
    response = client.post("/comments/", 
        json={
            "content": "Original Comment",
            "task_id": task_id
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    comment_id = response.json()["id"]
    
    # Update the comment
    response = client.put(f"/comments/{comment_id}",
        json={"content": "Updated Comment"},
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    assert response.status_code == 200
    assert response.json()["content"] == "Updated Comment"

def test_delete_comment(create_test_user, get_test_token):
    # First create a task
    response = client.post("/tasks/", 
        json={
            "title": "Task for Comment Deletion",
            "description": "Task Description"
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    task_id = response.json()["id"]
    
    # Create a comment
    response = client.post("/comments/", 
        json={
            "content": "Comment to Delete",
            "task_id": task_id
        },
        headers={"Authorization": f"Bearer {get_test_token}"}
    )
    comment_id = response.json()["id"]
    
    # Delete the comment
    response = client.delete(f"/comments/{comment_id}", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 200
    
    # Try to get the deleted comment
    response = client.get(f"/comments/{comment_id}", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 404