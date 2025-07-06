#backend/app/routers/behavior.py
from fastapi import APIRouter, HTTPException, status
from app.database import SessionLocal
from app.models import BehavioralEvent, Session
from app.schemas.behavior import BehavioralEventCreate, BehavioralEventResponse

router = APIRouter(prefix="/behavior", tags=["Behavior"])

@router.post("/", response_model=BehavioralEventResponse)
def log_behavior(event: BehavioralEventCreate):
    db = SessionLocal()
    try:
        # ✅ Step 1: Check if the session exists
        session = db.query(Session).filter_by(session_id=event.session_id).first()
        if not session:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Session ID {event.session_id} does not exist"
            )

        # ✅ Step 2: Insert behavioral event
        db_event = BehavioralEvent(**event.dict())
        db.add(db_event)
        db.commit()
        db.refresh(db_event)
        return db_event

    except HTTPException:
        # Re-raise HTTP exceptions so FastAPI handles them properly (like 404)
        raise
    except Exception as e:
        print("🔥 Server-side error:", e)
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )
    finally:
        db.close()
