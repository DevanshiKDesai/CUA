from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session as SQLASession
from app.database import SessionLocal
from app.models import Session as DBSession, User
from app.schemas.session import SessionCreate, SessionResponse
from datetime import datetime
import uuid

router = APIRouter(tags=["Sessions"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/", response_model=SessionResponse, status_code=status.HTTP_201_CREATED)
def create_session(session_data: SessionCreate, db: SQLASession = Depends(get_db)):
    user = db.query(User).filter(User.user_id == session_data.user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with ID {session_data.user_id} not found."
        )

    new_session_id = str(uuid.uuid4())
    new_session = DBSession(
        session_id=new_session_id,
        user_id=session_data.user_id,
        start_time=datetime.utcnow()
    )

    try:
        db.add(new_session)
        db.commit()
        db.refresh(new_session)
        return new_session
    except Exception as e:
        db.rollback()
        print(f"Error creating session: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create session."
        )

@router.patch("/{session_id}/end", response_model=SessionResponse)
def end_session(session_id: str, db: SQLASession = Depends(get_db)):
    session = db.query(DBSession).filter(DBSession.session_id == session_id).first()
    if not session:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")

    session.end_time = datetime.utcnow()
    try:
        db.commit()
        db.refresh(session)
        return session
    except Exception as e:
        db.rollback()
        print(f"Error ending session: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to end session."
        )

@router.get("/{session_id}", response_model=SessionResponse)
def get_session(session_id: str, db: SQLASession = Depends(get_db)):
    session = db.query(DBSession).filter(DBSession.session_id == session_id).first()
    if not session:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")
    return session

@router.get("/", response_model=list[SessionResponse])
def get_all_sessions(db: SQLASession = Depends(get_db)):
    sessions = db.query(DBSession).order_by(DBSession.start_time).all()
    return sessions