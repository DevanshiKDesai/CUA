from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import BehavioralEvent, Session as DBSession
from app.schemas.behavior import BehavioralEventCreate, BehavioralEventResponse

router = APIRouter(tags=["Behavioral Events"])

@router.post("/", response_model=BehavioralEventResponse)
def log_behavior(event: BehavioralEventCreate, db: Session = Depends(get_db)):
    try:
        # This part of your logic is correct and remains unchanged.
        # It ensures a session exists before we try to log data for it.
        session = db.query(DBSession).filter_by(session_id=event.session_id).first()
        if not session:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Session ID {event.session_id} does not exist"
            )

        # --- START: IMPROVED LOGIC ---
        # ✅ 1. First, we check if a behavioral record already exists for this session.
        db_event = db.query(BehavioralEvent).filter_by(session_id=event.session_id).first()

        if db_event:
            # ✅ 2. If it EXISTS, we update its fields with the new data.
            # This is the "overwrite" logic you wanted.
            print(f"🔄 Updating existing behavioral data for session: {event.session_id}")
            for key, value in event.dict().items():
                setattr(db_event, key, value)
        else:
            # ✅ 3. If it does NOT exist, we create a new one, just like your old code did.
            print(f"✨ Creating new behavioral data for session: {event.session_id}")
            db_event = BehavioralEvent(**event.dict())
            db.add(db_event)
        # --- END: IMPROVED LOGIC ---

        # This part of your logic is also correct and remains unchanged.
        # It saves the changes (whether it was an update or a new record).
        db.commit() 
        db.refresh(db_event)
        return db_event
        
    except HTTPException:
        # Your error handling is correct and remains unchanged.
        raise
    except Exception as e:
        print("🔥 Server-side error during behavior logging:", e)
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An internal error occurred while logging behavioral data."
        )

