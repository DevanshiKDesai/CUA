# backend/routers/users.py

from fastapi import APIRouter, HTTPException
from app.database import SessionLocal
from app.models import User
from app.base_schemas import UserCreate
from sqlalchemy.exc import IntegrityError

router = APIRouter()

@router.post("/users/")
def create_user(user: UserCreate):
    db = SessionLocal()
    try:
        db_user = User(**user.dict())
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Email already registered")
    finally:
        db.close()
