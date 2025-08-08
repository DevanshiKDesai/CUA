# backend/app/models.py
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime
from app.database import engine

Base = declarative_base()

# 1. User Table
class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    sessions = relationship("Session", back_populates="user")
    transactions = relationship("TransactionProfile", back_populates="user")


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
    total_session_time = Column(Float, default=0.0)  # in seconds

    session = relationship("Session", back_populates="behavioral_events")


# 4. Transaction Profile Table
class TransactionProfile(Base):
    __tablename__ = "transaction_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"))

    average_purchase_value = Column(Float, default=0.0)
    purchase_frequency = Column(Float, default=0.0)  # purchases per month, maybe
    last_purchase_amount = Column(Float, default=0.0)
    last_purchase_time = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="transactions")


# ⚠️ Ensures tables get created in MySQL if they don’t exist already
Base.metadata.create_all(bind=engine)

