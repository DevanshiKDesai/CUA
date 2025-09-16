# backend/app/schemas/behavior.py

from pydantic import BaseModel
from typing import Optional

class BehavioralEventCreate(BaseModel):
    session_id: str
    keystroke_count: int = 0
    arrow_key_count: int = 0
    mouse_click_count: int = 0
    mouse_move_count: int = 0
    scroll_up_count: int = 0
    scroll_down_count: int = 0
    idle_count: int = 0
    total_session_time: float = 0.0
    # ✅ New: Velocity tracking fields
    avg_mouse_velocity: float = 0.0
    avg_typing_velocity: float = 0.0

class BehavioralEventResponse(BehavioralEventCreate):
    id: int

    class Config:
        from_attributes = True