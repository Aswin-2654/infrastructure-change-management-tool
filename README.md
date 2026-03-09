# Infrastructure Change Management Tool

A full-stack application built to streamline tracking, approving, and managing infrastructure changes. It includes a **Python/FastAPI backend** and a **React/TypeScript frontend** powered by Vite.

## 🛠 Features

- User authentication and authorization
- Submit, review, and approve infrastructure changes
- Status dashboard and change request forms
- Token-based (JWT) security with password hashing
- Modular backend with routers, schemas, and models
- Frontend with reusable components and state management

## 📁 Repository Structure

```
README.md
backend/            # FastAPI application
  app/
    auth/           # Authentication helpers and routes
    routers/        # API endpoints for changes and auth
    models.py       # ORM models
    schemas.py      # Pydantic schemas
    crud.py         # Database operations
    database.py     # Database connection and session
    main.py         # FastAPI app initialization
  tests/            # Backend unit tests
frontend/           # React + TypeScript frontend
  src/
    api/            # API client wrapper
    auth/           # Authentication utilities
    components/     # Reusable UI components
    pages/          # Route pages (Login, Dashboard, etc.)
    utils/          # Helper functions (e.g., toast notifications)
  public/
  package.json
  tsconfig.json
  vite.config.ts
```

## 🚀 Getting Started

### Backend

1. Navigate to `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   venv\Scripts\activate  # Windows
   pip install -r requirements.txt
   ```
3. Run the application:
   ```bash
   uvicorn app.main:app --reload
   ```
4. API docs available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### Frontend

1. Move to frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## ✅ Testing

Backend tests are located under `backend/tests` and use `pytest`.
Run them with:
```bash
cd backend
pytest
```

## 📦 Deployment

- Backend: containerize or deploy to any Python-friendly host
- Frontend: build with `npm run build` and serve static files via CDN or web server


## 📬 Contact

For questions or contributions, please open an issue or submit a pull request.