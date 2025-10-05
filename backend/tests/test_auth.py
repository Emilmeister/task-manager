import pytest
from fastapi.testclient import TestClient

from ..main import app

client = TestClient(app)

def test_register_user():
    response = client.post("/auth/register", json={
        "username": "testuser1",
        "email": "test1@example.com",
        "password": "testpassword"
    })
    assert response.status_code == 201
    assert "message" in response.json()

def test_register_duplicate_user():
    # First registration
    client.post("/auth/register", json={
        "username": "testuser2",
        "email": "test2@example.com",
        "password": "testpassword"
    })
    
    # Second registration with same username
    response = client.post("/auth/register", json={
        "username": "testuser2",
        "email": "test2_new@example.com",
        "password": "testpassword"
    })
    assert response.status_code == 400

def test_login_user():
    # First register a user
    client.post("/auth/register", json={
        "username": "testuser3",
        "email": "test3@example.com",
        "password": "testpassword"
    })
    
    # Then login
    response = client.post("/auth/login", data={
        "username": "testuser3",
        "password": "testpassword"
    })
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert "token_type" in response.json()

def test_login_invalid_credentials():
    response = client.post("/auth/login", data={
        "username": "nonexistentuser",
        "password": "wrongpassword"
    })
    assert response.status_code == 401