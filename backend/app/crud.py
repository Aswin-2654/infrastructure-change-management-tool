from app.database import users_collection, changes_collection
from app.auth.password_utils import hash_password, verify_password
from datetime import datetime
from bson import ObjectId
from bson.errors import InvalidId
from fastapi import HTTPException


async def create_user(data: dict):
    if await users_collection.find_one({"email": data["email"]}):
        return None

    user = {
        "email": data["email"],
        "password": hash_password(data["password"]),
        "role": data["role"]
    }

    await users_collection.insert_one(user)
    return user


async def authenticate_user(email: str, password: str):
    user = await users_collection.find_one({"email": email})
    if not user:
        return None
    if not verify_password(password, user["password"]):
        return None
    return user


# ---------- CHANGES ---------- submit

async def create_change(data: dict, requested_by: str):
    change = {
        "title": data["title"],
        "description": data["description"],
        "change_type": data["change_type"],
        "priority": data.get("priority", "MEDIUM"),
        "planned_date": data["planned_date"],
        "status": "PENDING",
        "requested_by": requested_by,
        "created_at": datetime.utcnow(),
        "approved_by": None,
        "approved_at": None,
        "comments": None
    }

    result = await changes_collection.insert_one(change)
    
    return {
        "id": str(result.inserted_id),
        **change
    }
#fetch change request
async def get_changes(user: dict, status: str | None = None):
    query = {}


    if user.get("role") != "APPROVER":
        query["requested_by"] = user["email"]


    if status:
        query["status"] = status

    results = []
    cursor = changes_collection.find(query)
    async for c in cursor:
        c["id"] = str(c.pop("_id"))
        results.append(c)

    return results

#update changes
async def update_change(change_id: str, action: str, approver: str, comments: str):
    try:
        oid = ObjectId(change_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid change ID")

    await changes_collection.update_one(
        {"_id": oid},
        {"$set": {
            "status": action,
            "approved_by": approver,
            "approved_at": datetime.utcnow(),
            "comments": comments
        }}
    )

    c = await changes_collection.find_one({"_id": oid})
    if not c:
        raise HTTPException(status_code=404, detail="Change not found")

    c["id"] = str(c.pop("_id"))
    return c
