from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class UserBase(BaseModel):
    first_name: str
    last_name: str
    email: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    ip_address: Optional[str] = None
    place_name: Optional[str] = None

class UserCreate(UserBase):
    pass

class UserResponse(UserBase):
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    email: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    # ✅ FIX: Added place_name for consistency with the login endpoint logic
    place_name: Optional[str] = None
