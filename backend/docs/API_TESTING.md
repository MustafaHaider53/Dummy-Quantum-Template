# API Testing Guide

This guide explains how to test the REST API endpoints and demonstrates the improved error handling system.

## 🚀 Quick Start

### 1. Start the Flask Application

```bash
cd backend
python app.py
```

The API will be available at `http://localhost:5000/api/v1`

### 2. Run the Test Script

```bash
cd backend
python test_api.py
```

## 📋 Test Coverage

The test script covers the following scenarios:

### ✅ Valid Operations
- **User Signup**: Complete user registration with tenant creation
- **User Login**: Authentication with valid credentials

### ❌ Error Handling
- **Missing Fields**: 400 Bad Request for incomplete data
- **Invalid Email**: 400 Bad Request for malformed email addresses
- **Duplicate Username**: 400 Bad Request for existing usernames
- **Invalid Credentials**: 401 Unauthorized for wrong passwords
- **Unauthorized Access**: 401 Unauthorized for protected endpoints
- **Validation Errors**: 400 Bad Request for various validation failures

## 🔧 Error Handling Improvements

### Before (500 Internal Server Error)
```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred"
}
```

### After (400 Bad Request)
```json
{
  "error": "Validation Error",
  "message": "Invalid input data",
  "details": [
    {
      "loc": ["body", "email"],
      "msg": "value is not a valid email address",
      "type": "value_error.email"
    }
  ]
}
```

## 📊 Expected Test Results

### Successful Signup
```json
{
  "id": 1,
  "username": "testuser123",
  "email": "test@example.com",
  "first_name": "Test",
  "last_name": "User",
  "tenant_id": 1,
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T00:00:00",
  "full_name": "Test User"
}
```

### Validation Error Response
```json
{
  "error": "Validation Error",
  "message": "Invalid input data",
  "details": [
    {
      "loc": ["body", "email"],
      "msg": "value is not a valid email address",
      "type": "value_error.email"
    },
    {
      "loc": ["body", "password"],
      "msg": "ensure this value has at least 8 characters",
      "type": "value_error.any_str.min_length"
    }
  ]
}
```

## 🛠️ Manual Testing with curl

### Test Valid Signup
```bash
curl -X POST http://localhost:5000/api/v1/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "tenant_name": "Test Corp",
    "first_name": "Test",
    "last_name": "User"
  }'
```

### Test Invalid Signup (Missing Fields)
```bash
curl -X POST http://localhost:5000/api/v1/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser"
  }'
```

### Test Invalid Email
```bash
curl -X POST http://localhost:5000/api/v1/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "invalid-email",
    "password": "password123",
    "tenant_name": "Test Corp"
  }'
```

## 🔍 Key Improvements Made

### 1. **Proper Error Handling**
- Pydantic validation errors now return 400 Bad Request instead of 500 Internal Server Error
- Custom error handler catches `ValidationError` exceptions
- Structured error responses with detailed validation information

### 2. **Enhanced Schema Validation**
- Complete field definitions with proper constraints
- Email format validation
- Password length requirements
- Username uniqueness checks

### 3. **Comprehensive Testing**
- Automated test script covering all scenarios
- Manual testing examples with curl
- Clear expected vs actual results

### 4. **Better User Experience**
- Clear error messages for frontend integration
- Consistent error response format
- Detailed validation feedback

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Find and kill the process using port 5000
   lsof -ti:5000 | xargs kill -9
   ```

2. **Database Connection Issues**
   ```bash
   # Ensure the database is running
   python -c "from config.database import db; db.create_all()"
   ```

3. **Missing Dependencies**
   ```bash
   pip install -r requirements/dev.txt
   ```

### Debug Mode

To run the Flask app in debug mode for better error messages:

```python
# In app.py
if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
```

## 📈 Next Steps

1. **Add Authentication Tests**: Test JWT token generation and validation
2. **Role-Based Access Tests**: Test different user roles and permissions
3. **Integration Tests**: Test complete user workflows
4. **Performance Tests**: Load testing for multiple concurrent requests
5. **API Documentation**: Generate OpenAPI/Swagger documentation

## 🎯 Success Criteria

✅ **All validation errors return 400 Bad Request**  
✅ **Error responses include detailed validation information**  
✅ **Frontend receives clear, actionable error messages**  
✅ **No more 500 Internal Server Errors for validation issues**  
✅ **Comprehensive test coverage for all scenarios** 