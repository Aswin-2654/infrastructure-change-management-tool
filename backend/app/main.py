from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth_routes, change_routes
from app.database import changes_collection, users_collection

app = FastAPI(title="Infrastructure Change Management Tool")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(change_routes.router)


@app.get("/")
def root():
    return {"message": "MongoDB backend running"}


@app.get("/debug/changes-count")
async def debug_changes():
    """Debug endpoint to check if changes exist in database"""
    try:
        count = await changes_collection.count_documents({})
        return {
            "changes_count": count,
            "message": f"Found {count} changes in database"
        }
    except Exception as e:
        return {
            "error": str(e),
            "message": "Failed to count changes"
        }


@app.get("/debug/users-count")
async def debug_users():
    """Debug endpoint to check if users exist in database"""
    try:
        count = await users_collection.count_documents({})
        return {
            "users_count": count,
            "message": f"Found {count} users in database"
        }
    except Exception as e:
        return {
            "error": str(e),
            "message": "Failed to count users"
        }
