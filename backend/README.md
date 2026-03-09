# Infrastructure Change Management Tool - Backend

## 📋 Project Overview

A comprehensive change management system for infrastructure modifications (firewall rules, server upgrades, network changes, etc.). The system logs all changes, tracks approvals, and maintains a complete audit trail for compliance and governance.

**Problem Statement**: Manual infrastructure change tracking causes audit issues and operational risks. This system automates change requests, approvals, and documentation.

---

## ✨ Features

### Core Functionality
- **Change Request Submission**: Submit infrastructure changes with detailed descriptions
- **Approval/Rejection Workflow**: Approve or reject pending changes with comments
- **Status Tracking**: Track change requests by status (PENDING, APPROVED, REJECTED)
- **Audit Trail**: Complete history of all changes and approvals
- **Role-Based Access**: REQUESTER and APPROVER roles

### Technical Features
- FastAPI backend with async support
- MongoDB for persistent storage
- JWT authentication and authorization
- Comprehensive test coverage
- RESTful API endpoints

---

## 🛠️ Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Framework** | FastAPI | 0.128.0 |
| **Server** | Uvicorn | 0.30.0 |
| **Database** | MongoDB | 4.16.0 |
| **ODM** | Motor (Async) | 3.7.1 |
| **Authentication** | JWT (python-jose) | 3.3.0 |
| **Password Hashing** | Argon2 | 25.1.0 |
| **Testing** | Pytest | 8.0.2 |
| **Async Testing** | pytest-asyncio | 0.21.1 |

---

## 📦 Installation

### Prerequisites
- Python 3.10+
- MongoDB 4.4+
- pip package manager

### Setup Steps

1. **Clone the Repository**
```bash
cd "c:\Users\304511\Desktop\PYTHON_LMS_2_repo\infrastructurechange management tool\backend"
```

2. **Create Virtual Environment**
```bash
python -m venv myvenv
myvenv\Scripts\activate  # Windows
# or
source myvenv/bin/activate  # Linux/Mac
```

3. **Install Dependencies**
```bash
pip install -r requirements.txt
```

4. **Configure Environment Variables**
Create a `.env` file in the backend directory:
```env
MONGO_URI=mongodb://localhost:27017
DB_NAME=infrastructure_change_db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
```

5. **Start MongoDB**
```bash
# Windows
mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

---

## 🚀 Running the Application

### Start the Server
```bash
cd backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### Access Documentation
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## 🧪 Testing

### Run All Tests
```bash
python -m pytest tests/ -v
```

### Run Specific Test
```bash
# Test change creation
python -m pytest tests/test_changes.py::test_change_creation -v

# Test approval validation
python -m pytest tests/test_changes.py::test_approval_validation -v
```

### Run Tests with Coverage
```bash
python -m pytest tests/ -v --cov=app --cov-report=html
```

### Test Results
```
✅ test_change_creation - Tests creating change requests
✅ test_approval_validation - Tests approval workflow validation
```

---

## 📚 API Endpoints

### Authentication

#### **Sign Up**
```http
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "role": "REQUESTER"  # or "APPROVER"
}
```

#### **Login**
```http
POST /auth/login
Content-Type: application/x-www-form-urlencoded

username=user@example.com&password=securepassword
```

Response:
```json
{
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```

### Change Management

#### **Create Change Request**
```http
POST /changes
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Open firewall port 443",
  "description": "Allow HTTPS inbound from internet",
  "change_type": "FIREWALL",
  "priority": "HIGH",
  "planned_date": "2026-01-30T10:00:00",
  "requested_by": "alice@example.com"
}
```

Response:
```json
{
  "id": "1",
  "title": "Open firewall port 443",
  "description": "Allow HTTPS inbound from internet",
  "change_type": "FIREWALL",
  "priority": "HIGH",
  "status": "PENDING",
  "requested_by": "alice@example.com",
  "created_at": "2026-01-25T10:00:00Z"
}
```

#### **Get Changes**
```http
GET /changes?status=PENDING
Authorization: Bearer {token}
```

#### **Approve/Reject Change**
```http
PUT /changes/{change_id}/action
Authorization: Bearer {token}
Content-Type: application/json

{
  "action": "APPROVED",  # or "REJECTED"
  "comments": "Looks good. Approved for production."
}
```

#### **Get Change by ID**
```http
GET /changes/{change_id}
Authorization: Bearer {token}
```

---

## 📊 Data Models

### User Document
```json
{
  "_id": "ObjectId",
  "email": "user@example.com",
  "password": "hashed_password",
  "role": "REQUESTER | APPROVER",
  "created_at": "2026-01-25T10:00:00Z"
}
```

### Change Request Document
```json
{
  "_id": "ObjectId",
  "id": "1",
  "title": "Open firewall port 443",
  "description": "Allow HTTPS inbound from internet",
  "change_type": "FIREWALL",
  "priority": "LOW | MEDIUM | HIGH",
  "planned_date": "2026-01-30T10:00:00Z",
  "requested_by": "alice@example.com",
  "status": "PENDING | APPROVED | REJECTED",
  "created_at": "2026-01-25T10:00:00Z",
  "approved_by": "bob@example.com",
  "approved_at": "2026-01-25T11:00:00Z",
  "comments": "Approved for production"
}
```

---

## 📁 Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app initialization
│   ├── database.py          # MongoDB connection setup
│   ├── models.py            # Data models documentation
│   ├── schemas.py           # Pydantic request/response schemas
│   ├── auth/
│   │   ├── __init__.py
│   │   ├── auth_routes.py   # Authentication endpoints
│   │   └── auth_service.py  # Auth business logic
│   ├── routers/
│   │   ├── __init__.py
│   │   ├── auth_routes.py   # Auth router
│   │   └── change_routes.py # Change request router
│   └── crud/
│       ├── __init__.py
│       ├── auth.py          # User CRUD operations
│       └── changes.py       # Change CRUD operations
├── tests/
│   ├── __init__.py
│   ├── conftest.py          # Pytest fixtures
│   └── test_changes.py      # Change management tests
├── requirements.txt         # Dependencies
├── pytest.ini              # Pytest configuration
├── .env                    # Environment variables (create locally)
└── README.md               # This file
```

---

## 🔐 Authentication & Authorization

### Token Generation
- Uses JWT (JSON Web Tokens)
- Token lifetime: 30 minutes (configurable)
- Algorithm: HS256

### Roles
- **REQUESTER**: Can submit change requests
- **APPROVER**: Can approve/reject changes

### Protected Routes
All change management endpoints require valid JWT token in `Authorization` header:
```
Authorization: Bearer {token}
```

---

## 🧪 Test Coverage

### test_change_creation
**Purpose**: Verify change request creation workflow

**Test Steps**:
1. Submit a new change request via POST `/changes`
2. Verify HTTP 200 response
3. Confirm response contains required fields
4. Validate change status is PENDING

**Expected Results**: ✅ PASSED

### test_approval_validation
**Purpose**: Verify approval validation rules

**Test Steps**:
1. Create a change request
2. Attempt approval by non-existent approver (ID: 999)
3. Verify proper error handling

**Expected Results**: ✅ PASSED

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
```
Error: Cannot connect to MongoDB
Solution: Ensure MongoDB service is running on localhost:27017
```

### Port Already in Use
```
Error: Address already in use
Solution: Change port with: uvicorn app.main:app --port 8001
```

### Test Failures
```
Error: Tests fail with import errors
Solution: Run: pip install -r requirements.txt
```

### JWT Token Expired
```
Error: 401 Unauthorized
Solution: Login again to get a new token
```

---

## 📝 Configuration

### Environment Variables
Create `.env` file:
```env
# MongoDB
MONGO_URI=mongodb://localhost:27017
DB_NAME=infrastructure_change_db

# JWT
SECRET_KEY=your-super-secret-key-change-this
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Testing
MONGO_TEST_URI=mongodb://localhost:27017
TEST_DB_NAME=test_infrastructure_change_db
```

---

## 🚦 API Response Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

---

## 📋 Example Usage

### 1. Create User (Sign Up)
```bash
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "password123",
    "role": "REQUESTER"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=alice@example.com&password=password123"
```

### 3. Create Change Request
```bash
curl -X POST http://localhost:8000/changes \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Firewall update",
    "description": "Open port 443",
    "change_type": "FIREWALL",
    "priority": "HIGH",
    "requested_by": "alice@example.com"
  }'
```

### 4. Get Pending Changes
```bash
curl http://localhost:8000/changes?status=PENDING \
  -H "Authorization: Bearer {token}"
```

---

## 🤝 Contributing

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make changes and test: `pytest tests/ -v`
3. Commit: `git commit -am 'Add feature'`
4. Push: `git push origin feature/your-feature`

---

## 📄 License

This project is part of the Python LMS 2 course.

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation at `/docs`
3. Check test files for usage examples

---

## 🔄 Development Workflow

### Local Development
```bash
# Start MongoDB
docker run -d -p 27017:27017 mongo

# Install dependencies
pip install -r requirements.txt

# Run server
python -m uvicorn app.main:app --reload

# In another terminal, run tests
python -m pytest tests/ -v
```

### Before Committing
```bash
# Run all tests
python -m pytest tests/ -v

# Check code quality (optional)
# flake8 app/ tests/
```

---

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Motor Async Driver](https://motor.readthedocs.io/)
- [Pytest Documentation](https://docs.pytest.org/)

---

**Last Updated**: January 26, 2026  
**Version**: 1.0.0  
**Status**: ✅ All tests passing
