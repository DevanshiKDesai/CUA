# backend/main.py

from fastapi import FastAPI
from app.routers import users, sessions, behavior, transaction
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Optional: for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router)
app.include_router(sessions.router)
app.include_router(behavior.router)
app.include_router(transaction.router)
