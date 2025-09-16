# train_anomaly_model.py

import os
import mysql.connector
import pandas as pd
import torch
import torch.nn as nn
import torch.optim as optim
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split

# --- Database Configuration ---
DB_NAME = os.getenv("DB_NAME", "sifer_db")
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "Devudattu4444")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "3306")

MODEL_PATH = "anomaly_model.pth"

# --- Model ---
class BehaviorAutoencoder(nn.Module):
    def __init__(self, input_dim):
        super().__init__()
        self.encoder = nn.Sequential(
            nn.Linear(input_dim, 16),
            nn.ReLU(),
            nn.Linear(16, 8),
            nn.ReLU()
        )
        self.decoder = nn.Sequential(
            nn.Linear(8, 16),
            nn.ReLU(),
            nn.Linear(16, input_dim)
        )

    def forward(self, x):
        return self.decoder(self.encoder(x))

# --- Database Connection ---
def get_db_connection():
    conn = mysql.connector.connect(
        database=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD,
        host=DB_HOST,
        port=DB_PORT
    )
    return conn

# --- Fetch data ---
def fetch_training_data(conn):
    query = """
    SELECT
        be.keystroke_count,
        be.arrow_key_count,
        be.mouse_click_count,
        be.mouse_move_count,
        be.scroll_up_count,
        be.scroll_down_count,
        be.idle_count,
        be.total_session_time,
        tp.last_purchase_amount,
        tp.average_purchase_value
    FROM behavioral_events be
    JOIN sessions s ON be.session_id = s.session_id
    LEFT JOIN transaction_profiles tp ON s.user_id = tp.user_id
    WHERE tp.average_purchase_value IS NOT NULL;
    """
    df = pd.read_sql(query, conn)
    return df

# --- Training ---
def train_model(df):
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(df.fillna(0).values)

    X_train, X_val = train_test_split(X_scaled, test_size=0.2, random_state=42)

    input_dim = X_train.shape[1]
    model = BehaviorAutoencoder(input_dim)
    criterion = nn.MSELoss()
    optimizer = optim.Adam(model.parameters(), lr=0.001)

    X_train_tensor = torch.tensor(X_train, dtype=torch.float32)
    X_val_tensor = torch.tensor(X_val, dtype=torch.float32)

    epochs = 200
    for epoch in range(epochs):
        model.train()
        optimizer.zero_grad()
        outputs = model(X_train_tensor)
        loss = criterion(outputs, X_train_tensor)
        loss.backward()
        optimizer.step()

        model.eval()
        with torch.no_grad():
            val_outputs = model(X_val_tensor)
            val_loss = criterion(val_outputs, X_val_tensor).item()

        if (epoch + 1) % 10 == 0:
            print(f"Epoch [{epoch+1}/{epochs}], Train Loss: {loss.item():.6f}, Val Loss: {val_loss:.6f}")

    torch.save(model.state_dict(), MODEL_PATH)
    print(f"Model saved to {MODEL_PATH}")

# --- Main ---
if __name__ == "__main__":
    conn = get_db_connection()
    df = fetch_training_data(conn)
    conn.close()

    if df.empty:
        print("No data found for training.")
    else:
        print(f"Fetched {len(df)} records for training.")
        train_model(df)
