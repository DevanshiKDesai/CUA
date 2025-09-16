from fastapi import APIRouter, HTTPException, status, Depends, Request
from sqlalchemy.orm import Session
from datetime import datetime

from app.database import get_db
# ✅ FIX: Import both User and TransactionProfile models
from app.models import User, TransactionProfile
from app.schemas.user import UserCreate, UserResponse, UserLogin

router = APIRouter(tags=["Users"])

# -------------------------
# Create user
# -------------------------
@router.post("/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def create_user(user: UserCreate, request: Request, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )
    
    ip_address = request.client.host if request.client else None

    db_user = User(
        first_name=user.first_name,
        last_name=user.last_name,
        email=user.email,
        latitude=user.latitude,
        longitude=user.longitude,
        place_name=user.place_name,
        ip_address=ip_address,
        created_at=datetime.utcnow()
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    # ✅ FIX: Proactively create a transaction profile with zeroed-out initial values.
    # This guarantees that the first purchase will be calculated correctly.
    initial_profile = TransactionProfile(
        user_id=db_user.user_id,
        average_purchase_value=0.0,
        purchase_frequency=0.0,
        last_purchase_amount=0.0
    )
    db.add(initial_profile)
    db.commit()
    
    return db_user

# -------------------------
# Get user by email
# -------------------------
@router.get("/by-email/{email}", response_model=UserResponse)
def get_user_by_email(email: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found with this email")
    return user

# -------------------------
# Get user by ID
# -------------------------
@router.get("/{user_id}", response_model=UserResponse)
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.user_id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user

# -------------------------
# Login user & update location
# -------------------------
@router.post("/login")
def login_user(request: UserLogin, client_request: Request, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == request.email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if request.latitude is not None and request.longitude is not None:
        user.latitude = request.latitude
        user.longitude = request.longitude
    if request.place_name is not None:
        user.place_name = request.place_name
    
    ip_address = client_request.client.host if client_request.client else None
    if ip_address:
        user.ip_address = ip_address

    db.commit()
    db.refresh(user)

    return {
        "user_id": user.user_id,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "email": user.email,
        "latitude": user.latitude,
        "longitude": user.longitude,
        "ip_address": user.ip_address,
        "place_name": user.place_name,
    }
