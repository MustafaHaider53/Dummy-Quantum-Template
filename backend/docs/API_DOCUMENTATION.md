# REST API Documentation

## Overview

This document describes the REST API endpoints for the Quantum-Edge Backend application. The API uses Pydantic for request/response validation and follows RESTful conventions.

## Base URL

```
http://localhost:5000/api/v1
```

## Authentication

Most endpoints require authentication. Include the user session cookie or implement JWT tokens for production.

## Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "error": "Error Type",
  "message": "Detailed error message"
}
```

## Endpoints

### Authentication

#### POST /auth/login
Login with username and password.

**Request Body:**
```json
{
  "username": "john_doe",
  "password": "secure_password"
}
```

**Response:**
```json
{
  "access_token": "dummy_token",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "active": true,
    "tenant_id": 1,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z",
    "full_name": "John Doe"
  },
  "permissions": ["user.create", "user.read", "user.update"],
  "role": "Admin"
}
```

#### POST /auth/register
Register a new user with tenant creation.

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure_password",
  "tenant_name": "Acme Corporation",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "active": true,
    "tenant_id": 1,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z",
    "full_name": "John Doe"
  }
}
```

### User Management

#### GET /users
List users in current tenant with pagination.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `per_page` (optional): Items per page (default: 20, max: 100)

**Response:**
```json
{
  "items": [
    {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "active": true,
      "tenant_id": 1,
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z",
      "full_name": "John Doe"
    }
  ],
  "total": 1,
  "page": 1,
  "per_page": 20,
  "pages": 1
}
```

**Required Permission:** `user.list`

#### POST /users
Create a new user in current tenant.

**Request Body:**
```json
{
  "username": "jane_doe",
  "email": "jane@example.com",
  "password": "secure_password",
  "first_name": "Jane",
  "last_name": "Doe",
  "active": true
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "data": {
    "id": 2,
    "username": "jane_doe",
    "email": "jane@example.com",
    "first_name": "Jane",
    "last_name": "Doe",
    "active": true,
    "tenant_id": 1,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z",
    "full_name": "Jane Doe"
  }
}
```

**Required Permission:** `user.create`

#### GET /users/{user_id}
Get a specific user.

**Response:**
```json
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "active": true,
  "tenant_id": 1,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z",
  "full_name": "John Doe"
}
```

**Required Permission:** `user.read`

#### PUT /users/{user_id}
Update a user.

**Request Body:**
```json
{
  "first_name": "Johnny",
  "last_name": "Smith",
  "email": "johnny@example.com"
}
```

**Response:**
```json
{
  "message": "User updated successfully",
  "data": {
    "id": 1,
    "username": "john_doe",
    "email": "johnny@example.com",
    "first_name": "Johnny",
    "last_name": "Smith",
    "active": true,
    "tenant_id": 1,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z",
    "full_name": "Johnny Smith"
  }
}
```

**Required Permission:** `user.update`

### Role Management

#### POST /users/{user_id}/roles
Assign a role to a user.

**Request Body:**
```json
{
  "role_name": "Manager"
}
```

**Response:**
```json
{
  "message": "Role 'Manager' assigned successfully"
}
```

**Required Permission:** `role.assign`

### Current User

#### GET /me
Get current user information.

**Response:**
```json
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "active": true,
  "tenant_id": 1,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z",
  "full_name": "John Doe"
}
```

#### GET /me/permissions
Get current user's permissions.

**Response:**
```json
{
  "permissions": ["user.create", "user.read", "user.update", "user.delete"],
  "role": "Admin",
  "role_level": 3
}
```

## Error Codes

- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error

## Validation Rules

### User Fields
- `username`: 3-25 characters, unique
- `email`: Valid email format, unique
- `password`: 6-40 characters
- `first_name`: 0-30 characters
- `last_name`: 0-30 characters
- `tenant_name`: 2-100 characters

### Pagination
- `page`: Minimum 1
- `per_page`: 1-100 items

## Testing the API

### Using curl

```bash
# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "john_doe", "password": "password"}'

# Get users (requires session cookie)
curl -X GET http://localhost:5000/api/v1/users \
  -H "Cookie: session=your_session_cookie"

# Create user
curl -X POST http://localhost:5000/api/v1/users \
  -H "Content-Type: application/json" \
  -H "Cookie: session=your_session_cookie" \
  -d '{"username": "jane_doe", "email": "jane@example.com", "password": "password", "first_name": "Jane", "last_name": "Doe"}'
```

### Using Python requests

```python
import requests

# Login
response = requests.post('http://localhost:5000/api/v1/auth/login', json={
    'username': 'john_doe',
    'password': 'password'
})

# Get session cookie
session_cookie = response.cookies.get('session')

# Get users
response = requests.get('http://localhost:5000/api/v1/users', cookies={
    'session': session_cookie
})

print(response.json())
```

## Best Practices

1. **Always validate input** using Pydantic schemas
2. **Handle errors gracefully** with proper HTTP status codes
3. **Use pagination** for large datasets
4. **Implement proper authentication** (JWT tokens for production)
5. **Log errors** for debugging
6. **Use consistent response formats**
7. **Implement rate limiting** for production
8. **Add API versioning** for future changes
