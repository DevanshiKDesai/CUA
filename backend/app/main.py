# backend/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import users, sessions, behavior, transaction
# ✅ 1. Import the database engine and Base for the reset logic
from app.database import engine, Base


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router, prefix="/users")
app.include_router(sessions.router, prefix="/sessions")
app.include_router(behavior.router, prefix="/behavioral_events")
app.include_router(transaction.router, prefix="/transactions")

@app.get("/")
def read_root():
    return {"message": "Welcome to the S.I.F.E.R. API"}

