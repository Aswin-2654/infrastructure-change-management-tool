from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import OAuth2PasswordRequestForm
from app.schemas import UserCreate
from app.auth.auth_utils import create_access_token
from app import crud

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/signup")
async def signup(user: UserCreate):
    u = await crud.create_user(user.model_dump())
    if not u:
        raise HTTPException(status_code=400, detail="User already exists")
    return {"email": u["email"], "role": u["role"]}


@router.post("/login")
async def login(form: OAuth2PasswordRequestForm = Depends()):
    user = await crud.authenticate_user(form.username, form.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({
        "email": user["email"],
        "role": user["role"]
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "email": user["email"],
        "role": user["role"]
    }
