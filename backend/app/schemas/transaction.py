# app/schemas/transaction.py

from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class TransactionProfileCreate(BaseModel):
    """
    Pydantic model for creating/updating a transaction profile.
    The client ONLY provides the user_id, the current purchase amount, and payment method.
    """
    user_id: int
    last_purchase_amount: float # This represents the current transaction's value
    payment_method: Optional[str] = None

class TransactionProfileResponse(BaseModel):
    """
    Pydantic model for responding with the full transaction profile data.
    """
    id: int
    user_id: int
    average_purchase_value: float
    purchase_frequency: float
    last_purchase_amount: float
    last_purchase_time: datetime
    payment_method: Optional[str] = None

    class Config:
        from_attributes = True