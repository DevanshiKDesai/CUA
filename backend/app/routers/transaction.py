# backend/routers/transactions.py

from fastapi import APIRouter
from app.database import SessionLocal
from app.models import TransactionProfile
from app.base_schemas import TransactionProfileCreate

router = APIRouter()

@router.post("/transactions/")
def log_transaction(transaction: TransactionProfileCreate):
    db = SessionLocal()
    db_record = TransactionProfile(**transaction.dict())
    db.add(db_record)
    db.commit()
    db.refresh(db_record)
    db.close()
    return db_record
