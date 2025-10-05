import pytest
from fastapi.testclient import TestClient

from ..main import app

client = TestClient(app)

def test_get_users_unauthorized():
    response = client.get("/users/")
    assert response.status_code == 401

def test_get_current_user(create_test_user, get_test_token):
    response = client.get("/users/me", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 200
    assert "username" in response.json()
    assert "email" in response.json()

def test_get_user_by_id(create_test_user, get_test_token):
    # First get current user to get their ID
    response = client.get("/users/me", headers={"Authorization": f"Bearer {get_test_token}"})
    user_id = response.json()["id"]
    
    # Then get user by ID
    response = client.get(f"/users/{user_id}", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 200
    assert response.json()["id"] == user_id

def test_get_nonexistent_user(get_test_token):
    response = client.get("/users/999999", headers={"Authorization": f"Bearer {get_test_token}"})
    assert response.status_code == 404