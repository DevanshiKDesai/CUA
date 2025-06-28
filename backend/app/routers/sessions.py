# backend/routers/sessions.py

from fastapi import APIRouter, HTTPException, status
from app.database import SessionLocal
from app.models import Session
from app.base_schemas import SessionCreate

router = APIRouter()

@router.post("/sessions/", status_code=status.HTTP_201_CREATED)
def create_session(session: SessionCreate):
    db = SessionLocal()
    try:
        db_session = Session(**session.dict())
        db.add(db_session)
        db.commit()
        db.refresh(db_session)
        return db_session
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create session: {str(e)}"
        )
    finally:
        db.close()
