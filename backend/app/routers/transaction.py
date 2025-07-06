# backend/app/routers/transactions.py (Pylance Warning Fix)

from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session as SQLASession
from app.database import SessionLocal
from app.models import TransactionProfile, User
from app.schemas.transaction import TransactionProfileCreate, TransactionProfileResponse
from datetime import datetime

router = APIRouter(tags=["Transactions"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/transactions/", response_model=TransactionProfileResponse, status_code=status.HTTP_201_CREATED)
def create_or_update_transaction_profile(
    profile_data: TransactionProfileCreate,
    db: SQLASession = Depends(get_db)
):
    try:
        user = db.query(User).filter(User.user_id == profile_data.user_id).first()
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"User with ID {profile_data.user_id} not found. A transaction profile must be linked to an existing user."
            )

        db_profile = db.query(TransactionProfile).filter(
            TransactionProfile.user_id == profile_data.user_id
        ).first()

        if db_profile:
            db_profile.average_purchase_value = profile_data.average_purchase_value # type: ignore
            db_profile.purchase_frequency = profile_data.purchase_frequency # type: ignore
            db_profile.last_purchase_amount = profile_data.last_purchase_amount # type: ignore
            db_profile.last_purchase_time = datetime.utcnow() # type: ignore # Pylance type ignore
            print(f"Updated transaction profile for user_id: {profile_data.user_id}")
        else:
            db_profile = TransactionProfile(
                user_id=profile_data.user_id,
                average_purchase_value=profile_data.average_purchase_value,
                purchase_frequency=profile_data.purchase_frequency,
                last_purchase_amount=profile_data.last_purchase_amount,
                last_purchase_time=datetime.utcnow()
            )
            db.add(db_profile)
            print(f"Created new transaction profile for user_id: {profile_data.user_id}")
        
        db.commit()
        db.refresh(db_profile)
        
        return db_profile
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"An unexpected error occurred during transaction profile operation: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error during transaction profile operation"
        )

@router.get("/{user_id}", response_model=TransactionProfileResponse)
def get_transaction_profile(user_id: int, db: SQLASession = Depends(get_db)):
    profile = db.query(TransactionProfile).filter(TransactionProfile.user_id == user_id).first()
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Transaction profile not found for this user")
    return profile

