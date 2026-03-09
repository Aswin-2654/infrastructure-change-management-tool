from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


# ---------- CHANGE SCHEMAS ----------

class ChangeCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=10, max_length=2000)
    change_type: str = Field(..., pattern="^(FIREWALL|SERVER|NETWORK|DATABASE|APPLICATION|SECURITY|OTHER)$")
    priority: str = Field(default="MEDIUM", pattern="^(LOW|MEDIUM|HIGH)$")
    planned_date: str = Field(..., description="ISO datetime string")


class ChangeAction(BaseModel):
    action: str = Field(..., pattern="^(APPROVED|REJECTED)$")
    comments: Optional[str] = None


class ChangeResponse(BaseModel):
    id: str
    title: str
    description: str
    change_type: str
    priority: str
    planned_date: str
    requested_by: str
    status: str
    created_at: datetime
    approved_by: Optional[str] = None
    approved_at: Optional[datetime] = None
    comments: Optional[str] = None


# ---------- USER SCHEMAS ----------

class UserCreate(BaseModel):
    email: str = Field(..., pattern=r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$")
    password: str = Field(..., min_length=6)
    role: str = Field(..., pattern="^(REQUESTER|APPROVER)$")


class UserLogin(BaseModel):
    email: str
    password: str
    role: str = Field(..., pattern="^(REQUESTER|APPROVER)$")


class UserResponse(BaseModel):
    id: str
    email: str
    role: str
