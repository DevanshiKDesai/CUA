# # backend/app/routers/users.py (Revised with get_user_by_email)

# from fastapi import APIRouter, HTTPException, status, Depends
# from sqlalchemy.orm import Session
# from app.database import SessionLocal
# from app.models import User
# from app.schemas.user import UserCreate, UserResponse # Assuming UserResponse is also in schemas
# from datetime import datetime

# router = APIRouter(tags=["Users"])

# # Dependency to get a database session
# def get_db():
#     db = SessionLocal()
#     try:
#         yield db
#     finally:
#         db.close()

# @router.post("/users/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
# def create_user(user: UserCreate, db: Session = Depends(get_db)):
#     """
#     Creates a new user in the database.
#     Returns the created user's details including their generated ID and creation timestamp.
#     Raises an HTTPException if a user with the provided email already exists.
#     """
#     try:
#         # Check if user with this email already exists
#         db_user = db.query(User).filter(User.email == user.email).first()
#         if db_user:
#             raise HTTPException(
#                 status_code=status.HTTP_400_BAD_REQUEST,
#                 detail="User with this email already exists"
#             )

#         # Create a new User instance from the Pydantic model data
#         db_user = User(
#             first_name=user.first_name,
#             last_name=user.last_name,
#             email=user.email,
#             created_at=datetime.utcnow() # Set the creation timestamp
#         )
        
#         db.add(db_user)
#         db.commit()
#         db.refresh(db_user)
        
#         return db_user
#     except HTTPException:
#         raise # Re-raise HTTP exceptions (like 400 for duplicate email)
#     except Exception as e:
#         db.rollback()
#         print(f"An unexpected error occurred during user creation: {e}")
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail="Internal server error during user creation"
#         )

# # ✅ NEW ENDPOINT: Get user by email
# @router.get("/users/by-email/{email}", response_model=UserResponse)
# def get_user_by_email(email: str, db: Session = Depends(get_db)):
#     """
#     Retrieves a user by their email address.
#     Returns 404 Not Found if no user with the given email exists.
#     """
#     user = db.query(User).filter(User.email == email).first()
#     if not user:
#         raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found with this email")
#     return user

# # You might still want the get_user_by_id endpoint if you use it elsewhere
# @router.get("/users/{user_id}", response_model=UserResponse)
# def get_user(user_id: int, db: Session = Depends(get_db)):
#     """
#     Retrieves a user by their user ID.
#     """
#     user = db.query(User).filter(User.user_id == user_id).first()
#     if not user:
#         raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
#     return user

# backend/app/routers/users.py

from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import User
from app.schemas.user import UserCreate, UserResponse
from datetime import datetime

router = APIRouter(tags=["Users"])

# Dependency: get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# -------------------------
# Create user
# -------------------------
@router.post("/users/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )

    db_user = User(
        first_name=user.first_name,
        last_name=user.last_name,
        email=user.email,
        created_at=datetime.utcnow()
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

# -------------------------
# Get user by email
# -------------------------
@router.get("/users/by-email/{email}", response_model=UserResponse)
def get_user_by_email(email: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found with this email")
    return user

# -------------------------
# Get user by ID
# -------------------------
@router.get("/users/{user_id}", response_model=UserResponse)
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.user_id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user
