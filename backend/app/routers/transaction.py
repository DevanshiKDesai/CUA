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

@router.post("/", response_model=TransactionProfileResponse, status_code=status.HTTP_201_CREATED)
def create_or_update_transaction_profile(
    profile_data: TransactionProfileCreate,
    db: SQLASession = Depends(get_db)
):
    try:
        # First, ensure the user exists
        user = db.query(User).filter(User.user_id == profile_data.user_id).first()
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"User with ID {profile_data.user_id} not found. A transaction profile must be linked to an existing user."
            )

        # Check if a transaction profile already exists for the user
        db_profile = db.query(TransactionProfile).filter(
            TransactionProfile.user_id == profile_data.user_id
        ).first()

        current_purchase_amount = profile_data.last_purchase_amount

        if db_profile:
            # ✅ FIX: This is where the logic is corrected.
            # If the frequency is 0, this is the FIRST real purchase.
            if db_profile.purchase_frequency == 0:
                db_profile.average_purchase_value = current_purchase_amount
                db_profile.purchase_frequency = 1
            else:
                # Normal update logic for subsequent purchases
                old_total_value = db_profile.average_purchase_value * db_profile.purchase_frequency
                new_frequency = db_profile.purchase_frequency + 1
                new_total_value = old_total_value + current_purchase_amount
                new_average = new_total_value / new_frequency
                db_profile.average_purchase_value = new_average
                db_profile.purchase_frequency = new_frequency
            
            db_profile.last_purchase_amount = current_purchase_amount
            db_profile.last_purchase_time = datetime.utcnow()
            db_profile.payment_method = profile_data.payment_method
            print(f"Updated transaction profile for user_id: {profile_data.user_id} with new average: {db_profile.average_purchase_value}")
        
        else:
            # ✅ Logic for creating a new profile (first purchase)
            db_profile = TransactionProfile(
                user_id=profile_data.user_id,
                average_purchase_value=current_purchase_amount,
                purchase_frequency=1,
                last_purchase_amount=current_purchase_amount,
                last_purchase_time=datetime.utcnow(),
                payment_method=profile_data.payment_method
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