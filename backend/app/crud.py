# backend/app/crud.py
from sqlalchemy.orm import Session
from app import models
from app.schemas.user import UserCreate

# Create new user
def create_user(db: Session, user: UserCreate):
    db_user = models.User(
        first_name=user.first_name,
        last_name=user.last_name,
        email=user.email,
        latitude=user.latitude,
        longitude=user.longitude,
        place_name=user.place_name, # ✅ Pass place_name to the model
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

# Get user by ID
def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.user_id == user_id).first()

# Get user by Email
def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

# List all users
def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.User).offset(skip).limit(limit).all()

# Update user location (and now place name)
def update_user_location(db: Session, user_id: int, latitude: float, longitude: float, place_name: str):
    db_user = db.query(models.User).filter(models.User.user_id == user_id).first()
    if db_user:
        db_user.latitude = latitude
        db_user.longitude = longitude
        db_user.place_name = place_name # ✅ Update place_name
        db.commit()
        db.refresh(db_user)
    return db_user