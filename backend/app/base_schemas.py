from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


# ---------- User Schemas ----------

class UserCreate(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr


class UserResponse(BaseModel):
    user_id: int
    first_name: str
    last_name: str
    email: EmailStr
    created_at: datetime

    class Config:
        orm_mode = True


# ---------- Session Schemas ----------

class SessionCreate(BaseModel):
    session_id: str
    user_id: Optional[int] = None


class SessionResponse(BaseModel):
    session_id: str
    user_id: int
    start_time: datetime
    end_time: Optional[datetime] = None

    class Config:
        orm_mode = True


# ---------- BehavioralEvent Schemas ----------

class BehavioralEventCreate(BaseModel):
    session_id: str
    keystroke_count: int
    arrow_key_count: int
    mouse_click_count: int
    mouse_move_count: int
    scroll_up_count: int
    scroll_down_count: int
    idle_count: int
    total_session_time: float


class BehavioralEventResponse(BehavioralEventCreate):
    id: int

    class Config:
        orm_mode = True


# ---------- TransactionProfile Schemas ----------

class TransactionProfileCreate(BaseModel):
    user_id: int
    average_purchase_value: float
    purchase_frequency: float
    last_purchase_amount: float
    last_purchase_time: datetime


class TransactionProfileResponse(TransactionProfileCreate):
    id: int

    class Config:
        orm_mode = True
