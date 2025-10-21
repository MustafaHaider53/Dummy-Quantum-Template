#!/usr/bin/env python3
"""
API Testing Script

This script tests the REST API endpoints and demonstrates proper error handling.
"""

import requests
import json
from typing import Dict, Any

BASE_URL = "http://localhost:5000/api/v1"


def test_signup_valid():
    """Test valid user signup."""
    print("=== Testing Valid Signup ===")
    
    data = {
        "username": "testuser123",
        "email": "test@example.com",
        "password": "password123",
        "tenant_name": "Test Corporation",
        "first_name": "Test",
        "last_name": "User"
    }
    
    response = requests.post(f"{BASE_URL}/signup", json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    return response.status_code == 200


def test_signup_invalid_missing_fields():
    """Test signup with missing required fields."""
    print("=== Testing Invalid Signup (Missing Fields) ===")
    
    data = {
        "username": "testuser",
        # Missing email and password
    }
    
    response = requests.post(f"{BASE_URL}/signup", json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    return response.status_code == 400


def test_signup_invalid_email():
    """Test signup with invalid email format."""
    print("=== Testing Invalid Signup (Invalid Email) ===")
    
    data = {
        "username": "testuser",
        "email": "invalid-email",
        "password": "password123",
        "tenant_name": "Test Corp"
    }
    
    response = requests.post(f"{BASE_URL}/signup", json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    return response.status_code == 400


def test_signup_duplicate_username():
    """Test signup with duplicate username."""
    print("=== Testing Invalid Signup (Duplicate Username) ===")
    
    data = {
        "username": "testuser123",  # Same as first test
        "email": "different@example.com",
        "password": "password123",
        "tenant_name": "Another Corp"
    }
    
    response = requests.post(f"{BASE_URL}/signup", json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    return response.status_code == 400


def test_login_valid():
    """Test valid user login."""
    print("=== Testing Valid Login ===")
    
    data = {
        "username": "testuser123",
        "password": "password123"
    }
    
    response = requests.post(f"{BASE_URL}/auth/login", json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    return response.status_code == 200


def test_login_invalid_credentials():
    """Test login with invalid credentials."""
    print("=== Testing Invalid Login ===")
    
    data = {
        "username": "testuser123",
        "password": "wrongpassword"
    }
    
    response = requests.post(f"{BASE_URL}/auth/login", json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    return response.status_code == 401


def test_get_users_without_auth():
    """Test getting users without authentication."""
    print("=== Testing Get Users (No Auth) ===")
    
    response = requests.get(f"{BASE_URL}/users")
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    return response.status_code == 401


def test_create_user_without_auth():
    """Test creating user without authentication."""
    print("=== Testing Create User (No Auth) ===")
    
    data = {
        "username": "newuser",
        "email": "newuser@example.com",
        "password": "password123",
        "first_name": "New",
        "last_name": "User"
    }
    
    response = requests.post(f"{BASE_URL}/users", json=data)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    return response.status_code == 401


def test_validation_errors():
    """Test various validation error scenarios."""
    print("=== Testing Validation Errors ===")
    
    test_cases = [
        {
            "name": "Empty Request Body",
            "data": {},
            "expected_status": 400
        },
        {
            "name": "Invalid Email Format",
            "data": {"username": "test", "email": "invalid", "password": "pass", "tenant_name": "corp"},
            "expected_status": 400
        },
        {
            "name": "Password Too Short",
            "data": {"username": "test", "email": "test@example.com", "password": "123", "tenant_name": "corp"},
            "expected_status": 400
        },
        {
            "name": "Username Too Short",
            "data": {"username": "ab", "email": "test@example.com", "password": "password123", "tenant_name": "corp"},
            "expected_status": 400
        }
    ]
    
    for test_case in test_cases:
        print(f"--- {test_case['name']} ---")
        response = requests.post(f"{BASE_URL}/signup", json=test_case["data"])
        
        print(f"Status Code: {response.status_code}")
        print(f"Expected: {test_case['expected_status']}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        print()
        
        if response.status_code != test_case["expected_status"]:
            print(f"❌ FAILED: Expected {test_case['expected_status']}, got {response.status_code}")
        else:
            print(f"✅ PASSED: Got expected status {response.status_code}")


def main():
    """Run all API tests."""
    print("🚀 Starting API Tests\n")
    
    # Test signup scenarios
    test_signup_valid()
    test_signup_invalid_missing_fields()
    test_signup_invalid_email()
    test_signup_duplicate_username()
    
    # Test login scenarios
    test_login_valid()
    test_login_invalid_credentials()
    
    # Test authentication requirements
    test_get_users_without_auth()
    test_create_user_without_auth()
    
    # Test validation errors
    test_validation_errors()
    
    print("🏁 API Tests Complete!")


if __name__ == "__main__":
    main() 