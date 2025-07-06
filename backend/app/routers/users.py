# backend/app/routers/users.py (Revised)

from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal # Assuming SessionLocal is defined here
from app.models import User
from app.base_schemas import UserCreate, UserResponse # Assuming UserResponse is also in base_schemas
from sqlalchemy.exc import IntegrityError
from datetime import datetime # Import datetime for setting created_at

router = APIRouter(tags=["Users"]) # Added tags for better OpenAPI documentation

# Dependency to get a database session
# This function will be called by FastAPI to provide a DB session to your route handlers.
def get_db():
    db = SessionLocal()
    try:
        yield db # 'yield' makes it a context manager, ensuring db.close() is called
    finally:
        db.close()

@router.post("/users/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    """
    Creates a new user in the database.
    Returns the created user's details including their generated ID and creation timestamp.
    Raises an HTTPException if a user with the provided email already exists.
    """
    try:
        # Create a new User instance from the Pydantic model data
        # Use user.model_dump() for Pydantic v2, or user.dict() for Pydantic v1
        db_user = User(
            first_name=user.first_name,
            last_name=user.last_name,
            email=user.email,
            created_at=datetime.utcnow() # Set the creation timestamp
        )
        
        db.add(db_user)
        db.commit() # Commit the transaction to save the user to the database
        db.refresh(db_user) # Refresh the instance to get the auto-generated user_id and created_at
        
        return db_user
    except IntegrityError:
        # This error typically occurs if a unique constraint (like email) is violated
        db.rollback() # Rollback the transaction in case of an error
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )
    except Exception as e:
        # Catch any other unexpected errors
        db.rollback()
        print(f"An unexpected error occurred: {e}") # Log the error for debugging
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error during user creation"
        )

