from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship
from .database import Base
from datetime import datetime

# 1. User Table
class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    ip_address = Column(String(50), nullable=True)
    place_name = Column(String(255), nullable=True)

    sessions = relationship("Session", back_populates="user")
    transactions = relationship("TransactionProfile", back_populates="user", uselist=False)

# 2. Session Table
class Session(Base):
    __tablename__ = "sessions"

    session_id = Column(String(255), primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"))
    start_time = Column(DateTime, default=datetime.utcnow)
    end_time = Column(DateTime, nullable=True)

    user = relationship("User", back_populates="sessions")
    behavioral_events = relationship("BehavioralEvent", back_populates="session")

# 3. Behavioral Event Table
class BehavioralEvent(Base):
    __tablename__ = "behavioral_events"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String(255), ForeignKey("sessions.session_id"))
    
    keystroke_count = Column(Integer, default=0)
    arrow_key_count = Column(Integer, default=0)
    mouse_click_count = Column(Integer, default=0)
    mouse_move_count = Column(Integer, default=0)
    scroll_up_count = Column(Integer, default=0)
    scroll_down_count = Column(Integer, default=0)
    idle_count = Column(Integer, default=0)
    total_session_time = Column(Float, default=0.0)
    avg_mouse_velocity = Column(Float, default=0.0)
    avg_typing_velocity = Column(Float, default=0.0)

    session = relationship("Session", back_populates="behavioral_events")

# 4. Transaction Profile Table
class TransactionProfile(Base):
    __tablename__ = "transaction_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"), unique=True)

    average_purchase_value = Column(Float, default=0.0)
    purchase_frequency = Column(Float, default=0.0)
    last_purchase_amount = Column(Float, default=0.0)
    last_purchase_time = Column(DateTime, default=datetime.utcnow)
    payment_method = Column(String(50), nullable=True)


    user = relationship("User", back_populates="transactions")

