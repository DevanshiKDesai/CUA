from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session as SQLASession  # Alias to avoid conflict with model.Session
from app.database import SessionLocal
from app.models import Session as DBSession, User
from app.schemas.session import SessionCreate, SessionResponse
from datetime import datetime
import uuid

router = APIRouter(tags=["Sessions"])  # Tag for better OpenAPI docs

# Dependency to get a DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/sessions/", response_model=SessionResponse, status_code=status.HTTP_201_CREATED)
def create_session(session_data: SessionCreate, db: SQLASession = Depends(get_db)):
    """
    Creates a new session for a given user.
    Generates a unique session_id and starts a session.
    """
    # Step 1: Ensure user exists
    user = db.query(User).filter(User.user_id == session_data.user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with ID {session_data.user_id} not found."
        )

    # Step 2: Generate unique session ID
    new_session_id = str(uuid.uuid4())

    # Step 3: Create session object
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
    """
    Ends a session by setting its end_time.
    """
    session = db.query(DBSession).filter(DBSession.session_id == session_id).first()
    if not session:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")

    session.end_time = datetime.utcnow()  # type: ignore  ← Prevents Pylance error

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
    """
    Retrieves a session by its session ID.
    """
    session = db.query(DBSession).filter(DBSession.session_id == session_id).first()
    if not session:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")
    return session

