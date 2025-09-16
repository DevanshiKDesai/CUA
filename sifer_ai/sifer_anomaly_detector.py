# # sifer_anomaly_detector.py (FIXED Behavioral Data Join for MySQL Database Schema)

# import os
# import mysql.connector
# import pandas as pd
# from datetime import datetime, timedelta
# import numpy as np

# # --- Database Configuration (UPDATE THESE WITH YOUR ACTUAL MySQL CREDENTIALS) ---
# # It's best practice to use environment variables for production.
# # For local testing, you can directly set them here.
# DB_NAME = os.getenv("DB_NAME", "sifer_db") # Your MySQL database name
# DB_USER = os.getenv("DB_USER", "root") # e.g., "root" or "user"
# DB_PASSWORD = os.getenv("DB_PASSWORD", "samratth") # e.g., "password"
# DB_HOST = os.getenv("DB_HOST", "localhost")
# DB_PORT = os.getenv("DB_PORT", "3306") # Default MySQL port is 3306

# # --- Anomaly Detection Thresholds (Multipliers) ---
# # These define how many times a metric can deviate from the user's average before being flagged.
# ANOMALY_THRESHOLDS = {
#     'idle_count_high': 2.0,   # Current idle_count > 2x average
#     'idle_count_low': 0.5,    # Current idle_count < 0.5x average
#     'arrow_key_count_high': 3.0, # Current arrow_key_count > 3x average
#     'mouse_click_count_high': 3.0, # Current mouse_click_count > 3x average
#     'mouse_move_count_high': 3.0, # Current mouse_move_count > 3x average
#     'scroll_high': 3.0,       # Current scroll_up/down_count > 3x average
#     'total_session_time_high': 3.0, # Current session_time > 3x average
#     'total_session_time_low': 0.2, # Current session_time < 0.2x average
#     'purchase_amount_high': 4.0, # Current purchase > 4x average purchase value
# }

# # --- Minimum Data Points for Baseline Calculation ---
# # A user needs at least this many sessions/transactions to calculate a meaningful average.
# MIN_DATA_POINTS_BEHAVIORAL = 2
# MIN_DATA_POINTS_TRANSACTIONAL = 1

# # --- Database Connection Function ---
# def get_db_connection():
#     """Establishes and returns a MySQL database connection."""
#     try:
#         conn = mysql.connector.connect(
#             database=DB_NAME,
#             user=DB_USER,
#             password=DB_PASSWORD,
#             host=DB_HOST,
#             port=DB_PORT
#         )
#         print(f"Successfully connected to MySQL database: {DB_NAME} at {DB_HOST}:{DB_PORT}")
#         return conn
#     except mysql.connector.Error as err:
#         print(f"Error connecting to MySQL database: {err}")
#         return None

# # --- Data Fetching Functions ---
# def fetch_all_behavioral_data(conn):
#     """
#     Fetches all behavioral data from the 'behavioral_events' table,
#     joining with 'sessions' to get the user_id and timestamp.
#     """
#     query = """
#     SELECT
#         s.user_id, -- Corrected: Get user_id from sessions table
#         be.session_id,
#         be.keystroke_count,
#         be.arrow_key_count,
#         be.mouse_click_count,
#         be.mouse_move_count,
#         be.scroll_up_count,
#         be.scroll_down_count,
#         be.idle_count,
#         be.total_session_time,
#         s.start_time AS timestamp -- Use session start_time as event timestamp for ordering
#     FROM behavioral_events be
#     JOIN sessions s ON be.session_id = s.session_id
#     ORDER BY s.start_time ASC;
#     """
#     try:
#         # Use a cursor to execute the query and fetch data
#         cursor = conn.cursor(dictionary=True) # Fetch rows as dictionaries
#         cursor.execute(query)
#         rows = cursor.fetchall()
#         cursor.close()
        
#         df = pd.DataFrame(rows)
#         print(f"Fetched {len(df)} behavioral data records from 'behavioral_events'.")
#         return df
#     except Exception as e:
#         print(f"Error fetching behavioral data: {e}")
#         return pd.DataFrame()

# def fetch_all_transaction_profiles(conn):
#     """
#     Fetches all transaction profiles from the 'transaction_profiles' table.
#     """
#     query = """
#     SELECT
#         tp.user_id,
#         tp.average_purchase_value,
#         tp.purchase_frequency,
#         tp.last_purchase_amount,
#         tp.last_purchase_time -- Corrected column name
#     FROM transaction_profiles tp;
#     """
#     try:
#         # Use a cursor to execute the query and fetch data
#         cursor = conn.cursor(dictionary=True) # Fetch rows as dictionaries
#         cursor.execute(query)
#         rows = cursor.fetchall()
#         cursor.close()

#         df = pd.DataFrame(rows)
#         print(f"Fetched {len(df)} transaction profile records from 'transaction_profiles'.")
#         return df
#     except Exception as e:
#         print(f"Error fetching transaction profiles: {e}")
#         return pd.DataFrame()

# # --- Baseline Calculation Function ---
# def calculate_user_baselines(behavioral_df, transactions_df):
#     """
#     Calculates historical average baselines for each user from their behavioral and transaction data.
#     Returns a dictionary of baselines keyed by user_id.
#     """
#     user_baselines = {}

#     # Calculate behavioral baselines
#     if not behavioral_df.empty:
#         # Ensure user_id is treated as a column, not an index, for direct access
#         behavioral_grouped = behavioral_df.groupby('user_id').agg(
#             avg_keystroke_count=('keystroke_count', 'mean'),
#             avg_arrow_key_count=('arrow_key_count', 'mean'),
#             avg_mouse_click_count=('mouse_click_count', 'mean'),
#             avg_mouse_move_count=('mouse_move_count', 'mean'),
#             avg_scroll_up_count=('scroll_up_count', 'mean'),
#             avg_scroll_down_count=('scroll_down_count', 'mean'),
#             avg_idle_count=('idle_count', 'mean'),
#             avg_total_session_time=('total_session_time', 'mean'),
#             behavioral_session_count=('session_id', 'nunique') # Count unique sessions
#         ).reset_index()

#         for index, row in behavioral_grouped.iterrows():
#             user_id = row['user_id']
#             if row['behavioral_session_count'] >= MIN_DATA_POINTS_BEHAVIORAL:
#                 user_baselines[user_id] = {
#                     'avg_keystroke_count': row['avg_keystroke_count'],
#                     'avg_arrow_key_count': row['avg_arrow_key_count'],
#                     'avg_mouse_click_count': row['avg_mouse_click_count'],
#                     'avg_mouse_move_count': row['avg_mouse_move_count'],
#                     'avg_scroll_up_count': row['avg_scroll_up_count'],
#                     'avg_scroll_down_count': row['avg_scroll_down_count'],
#                     'avg_idle_count': row['avg_idle_count'],
#                     'avg_total_session_time': row['avg_total_session_time'],
#                     'behavioral_data_sufficient': True
#                 }
#             else:
#                 user_baselines[user_id] = {'behavioral_data_sufficient': False}
#                 print(f"User {user_id}: Insufficient behavioral data ({int(row['behavioral_session_count'])} sessions) for baseline calculation.")
    
#     # Add transaction baselines (average_purchase_value is already aggregated)
#     if not transactions_df.empty:
#         for index, row in transactions_df.iterrows():
#             user_id = row['user_id']
#             if user_id not in user_baselines:
#                 user_baselines[user_id] = {} # Initialize if not already present from behavioral data

#             if pd.notna(row['average_purchase_value']):
#                 user_baselines[user_id]['avg_purchase_value'] = row['average_purchase_value']
#                 user_baselines[user_id]['transactional_data_sufficient'] = True
#             else:
#                 user_baselines[user_id]['transactional_data_sufficient'] = False
#                 print(f"User {user_id}: Insufficient transactional data (no average_purchase_value).")
    
#     print(f"Calculated baselines for {len(user_baselines)} users.")
#     return user_baselines

# # --- Anomaly Detection Function ---
# def detect_anomalies(user_id, latest_behavior, latest_transaction, baselines):
#     """
#     Detects anomalies for a given user based on their latest behavioral data and transaction.
#     Prints alerts to the console.
#     """
#     user_baseline = baselines.get(user_id)
#     if not user_baseline:
#         print(f"INFO: User {user_id} has no baseline data. Skipping anomaly detection.")
#         return

#     anomalies_found = []

#     # --- Payment Anomaly Check ---
#     # Check if transactional data is sufficient AND latest_transaction is available
#     if user_baseline.get('transactional_data_sufficient', False) and latest_transaction is not None:
#         avg_purchase = user_baseline.get('avg_purchase_value')
#         current_purchase = latest_transaction.get('last_purchase_amount')

#         # Ensure both average and current purchase values are not None/NaN
#         if avg_purchase is not None and current_purchase is not None and pd.notna(avg_purchase) and pd.notna(current_purchase):
#             if avg_purchase > 0: # Avoid division by zero for meaningful comparison
#                 if current_purchase > (avg_purchase * ANOMALY_THRESHOLDS['purchase_amount_high']):
#                     anomalies_found.append(
#                         f"Payment Anomaly: Current purchase ${current_purchase:.2f} is > {ANOMALY_THRESHOLDS['purchase_amount_high']}x "
#                         f"average (${avg_purchase:.2f})."
#                     )
#             elif current_purchase > 0 and avg_purchase == 0: # If average is zero but current is high
#                 anomalies_found.append(
#                     f"Payment Anomaly: Current purchase ${current_purchase:.2f} when average is 0."
#                 )
    
#     # --- Behavioral Anomaly Checks ---
#     # Check if behavioral data is sufficient AND latest_behavior is available
#     if user_baseline.get('behavioral_data_sufficient', False) and latest_behavior is not None:
#         # Idle Count
#         avg_idle = user_baseline['avg_idle_count']
#         current_idle = latest_behavior['idle_count']
#         if avg_idle > 0: 
#             if current_idle > (avg_idle * ANOMALY_THRESHOLDS['idle_count_high']):
#                 anomalies_found.append(
#                     f"Behavioral Anomaly: High idle count ({current_idle} vs avg {avg_idle:.2f} sessions)."
#                 )
#             elif current_idle < (avg_idle * ANOMALY_THRESHOLDS['idle_count_low']):
#                 anomalies_found.append(
#                     f"Behavioral Anomaly: Low idle count ({current_idle} vs avg {avg_idle:.2f} sessions)."
#                 )
#         elif current_idle > 0 and avg_idle == 0: 
#              anomalies_found.append(
#                     f"Behavioral Anomaly: High idle count ({current_idle} when average is 0)."
#                 )

#         # Arrow Key Count
#         avg_arrow = user_baseline['avg_arrow_key_count']
#         current_arrow = latest_behavior['arrow_key_count']
#         if current_arrow > (avg_arrow * ANOMALY_THRESHOLDS['arrow_key_count_high']):
#             anomalies_found.append(
#                 f"Behavioral Anomaly: High arrow key count ({current_arrow} vs avg {avg_arrow:.2f})."
#             )
#         elif current_arrow > 0 and avg_arrow == 0: 
#              anomalies_found.append(
#                     f"Behavioral Anomaly: High arrow key count ({current_arrow} when average is 0)."
#                 )

#         # Mouse Click Count
#         avg_clicks = user_baseline['avg_mouse_click_count']
#         current_clicks = latest_behavior['mouse_click_count']
#         if current_clicks > (avg_clicks * ANOMALY_THRESHOLDS['mouse_click_count_high']):
#             anomalies_found.append(
#                 f"Behavioral Anomaly: High mouse click count ({current_clicks} vs avg {avg_clicks:.2f})."
#             )
#         elif current_clicks > 0 and avg_clicks == 0: 
#              anomalies_found.append(
#                     f"Behavioral Anomaly: High mouse click count ({current_clicks} when average is 0)."
#                 )

#         # Mouse Move Count
#         avg_moves = user_baseline['avg_mouse_move_count']
#         current_moves = latest_behavior['mouse_move_count']
#         if current_moves > (avg_moves * ANOMALY_THRESHOLDS['mouse_move_count_high']):
#             anomalies_found.append(
#                 f"Behavioral Anomaly: High mouse move count ({current_moves} vs avg {avg_moves:.2f})."
#             )
#         elif current_moves > 0 and avg_moves == 0: 
#              anomalies_found.append(
#                     f"Behavioral Anomaly: High mouse move count ({current_moves} when average is 0)."
#                 )

#         # Scroll Counts (Up and Down)
#         avg_scroll_up = user_baseline['avg_scroll_up_count']
#         current_scroll_up = latest_behavior['scroll_up_count']
#         if current_scroll_up > (avg_scroll_up * ANOMALY_THRESHOLDS['scroll_high']):
#             anomalies_found.append(
#                 f"Behavioral Anomaly: High scroll UP count ({current_scroll_up} vs avg {avg_scroll_up:.2f})."
#             )
#         elif current_scroll_up > 0 and avg_scroll_up == 0: 
#              anomalies_found.append(
#                     f"Behavioral Anomaly: High scroll UP count ({current_scroll_up} when average is 0)."
#                 )

#         avg_scroll_down = user_baseline['avg_scroll_down_count']
#         current_scroll_down = latest_behavior['scroll_down_count']
#         if current_scroll_down > (avg_scroll_down * ANOMALY_THRESHOLDS['scroll_high']):
#             anomalies_found.append(
#                 f"Behavioral Anomaly: High scroll DOWN count ({current_scroll_down} vs avg {avg_scroll_down:.2f})."
#             )
#         elif current_scroll_down > 0 and avg_scroll_down == 0: 
#              anomalies_found.append(
#                     f"Behavioral Anomaly: High scroll DOWN count ({current_scroll_down} when average is 0)."
#                 )

#         # Total Session Time
#         avg_session_time = user_baseline['avg_total_session_time']
#         current_session_time = latest_behavior['total_session_time']
#         if avg_session_time > 0: 
#             if current_session_time > (avg_session_time * ANOMALY_THRESHOLDS['total_session_time_high']):
#                 anomalies_found.append(
#                     f"Behavioral Anomaly: High session time ({current_session_time}s vs avg {avg_session_time:.2f}s)."
#                 )
#             elif current_session_time < (avg_session_time * ANOMALY_THRESHOLDS['total_session_time_low']):
#                 anomalies_found.append(
#                     f"Behavioral Anomaly: Low session time ({current_session_time}s vs avg {avg_session_time:.2f}s)."
#                 )
#         elif current_session_time > 0 and avg_session_time == 0: 
#              anomalies_found.append(
#                     f"Behavioral Anomaly: High session time ({current_session_time}s when average is 0)."
#                 )


#     if anomalies_found:
#         print(f"\n--- ANOMALIES DETECTED for User ID: {user_id} ---")
#         if latest_behavior is not None:
#             print(f"  Latest Session ID: {latest_behavior['session_id']}")
#             print(f"  Latest Behavioral Data: Clicks={latest_behavior['mouse_click_count']}, Moves={latest_behavior['mouse_move_count']}, Time={latest_behavior['total_session_time']}s")
#         if latest_transaction is not None:
#             print(f"  Latest Transaction Amount: ${latest_transaction['last_purchase_amount']:.2f}")
#         for anomaly in anomalies_found:
#             print(f"  - {anomaly}")
#         print("------------------------------------------")
#     else:
#         print(f"INFO: No anomalies detected for User ID: {user_id}.")

# # --- Main Execution Logic ---
# def main():
#     conn = None
#     try:
#         conn = get_db_connection()
#         if conn is None:
#             print("Exiting: Could not establish database connection.")
#             return

#         # Fetch all data
#         behavioral_df = fetch_all_behavioral_data(conn)
#         transactions_df = fetch_all_transaction_profiles(conn)

#         if behavioral_df.empty and transactions_df.empty:
#             print("No data available in behavioral_events or transaction_profiles tables. Exiting.")
#             return

#         # Calculate baselines for all users
#         user_baselines = calculate_user_baselines(behavioral_df, transactions_df)

#         # Get unique user IDs to process
#         # Ensure 'user_id' column exists before calling .unique()
#         all_user_ids = set()
#         if not behavioral_df.empty and 'user_id' in behavioral_df.columns:
#             all_user_ids.update(behavioral_df['user_id'].unique())
#         if not transactions_df.empty and 'user_id' in transactions_df.columns:
#             all_user_ids.update(transactions_df['user_id'].unique())
        
#         if not all_user_ids:
#             print("No user IDs found in either behavioral or transaction data. Exiting.")
#             return

#         print(f"\nStarting anomaly detection for {len(all_user_ids)} unique users...")

#         for user_id in all_user_ids:
#             # Get the latest behavioral data for the current user
#             latest_behavior_for_user = behavioral_df[behavioral_df['user_id'] == user_id].sort_values(by='timestamp', ascending=False).head(1)
#             latest_behavior = latest_behavior_for_user.iloc[0].to_dict() if not latest_behavior_for_user.empty else None

#             # Get the transaction profile for the current user (already aggregated)
#             latest_transaction_for_user = transactions_df[transactions_df['user_id'] == user_id].head(1)
#             latest_transaction = latest_transaction_for_user.iloc[0].to_dict() if not latest_transaction_for_user.empty else None
            
#             # Perform anomaly detection
#             detect_anomalies(user_id, latest_behavior, latest_transaction, user_baselines)

#     finally:
#         if conn:
#             conn.close()
#             print("Database connection closed.")

# if __name__ == "__main__":
#     main()

'''Updated Code training torch'''

# sifer_anomaly_detector.py (with minimal PyTorch anomaly detection integration)

import os
import mysql.connector
import pandas as pd
from datetime import datetime, timedelta
import numpy as np
import torch
import torch.nn as nn

# --- Database Configuration ---
DB_NAME = os.getenv("DB_NAME", "sifer_db")
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "Your Password")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "3306")

# --- Anomaly Detection Thresholds ---
ANOMALY_THRESHOLDS = {
    'idle_count_high': 2.0,
    'idle_count_low': 0.5,
    'arrow_key_count_high': 3.0,
    'mouse_click_count_high': 3.0,
    'mouse_move_count_high': 3.0,
    'scroll_high': 3.0,
    'total_session_time_high': 3.0,
    'total_session_time_low': 0.2,
    'purchase_amount_high': 4.0,
}

MIN_DATA_POINTS_BEHAVIORAL = 2
MIN_DATA_POINTS_TRANSACTIONAL = 1

# --- ML Model for Anomaly Detection ---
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
        encoded = self.encoder(x)
        decoded = self.decoder(encoded)
        return decoded

def load_anomaly_model(path, input_dim):
    model = BehaviorAutoencoder(input_dim)
    model.load_state_dict(torch.load(path, map_location="cpu"))
    model.eval()
    return model

def score_anomaly(model, feature_vector):
    with torch.no_grad():
        x = torch.tensor(feature_vector, dtype=torch.float32).unsqueeze(0)
        reconstructed = model(x)
        loss = torch.mean((x - reconstructed) ** 2).item()
    return loss

MODEL_PATH = "anomaly_model.pth"
MODEL_ANOMALY_THRESHOLD = 0.05  # tune based on validation

# --- Database Connection Function ---
def get_db_connection():
    try:
        conn = mysql.connector.connect(
            database=DB_NAME,
            user=DB_USER,
            password=DB_PASSWORD,
            host=DB_HOST,
            port=DB_PORT
        )
        print(f"Successfully connected to MySQL database: {DB_NAME} at {DB_HOST}:{DB_PORT}")
        return conn
    except mysql.connector.Error as err:
        print(f"Error connecting to MySQL database: {err}")
        return None

# --- Data Fetching ---
def fetch_all_behavioral_data(conn):
    query = """
    SELECT
        s.user_id,
        be.session_id,
        be.keystroke_count,
        be.arrow_key_count,
        be.mouse_click_count,
        be.mouse_move_count,
        be.scroll_up_count,
        be.scroll_down_count,
        be.idle_count,
        be.total_session_time,
        s.start_time AS timestamp
    FROM behavioral_events be
    JOIN sessions s ON be.session_id = s.session_id
    ORDER BY s.start_time ASC;
    """
    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute(query)
        rows = cursor.fetchall()
        cursor.close()
        df = pd.DataFrame(rows)
        print(f"Fetched {len(df)} behavioral data records.")
        return df
    except Exception as e:
        print(f"Error fetching behavioral data: {e}")
        return pd.DataFrame()

def fetch_all_transaction_profiles(conn):
    query = """
    SELECT
        tp.user_id,
        tp.average_purchase_value,
        tp.purchase_frequency,
        tp.last_purchase_amount,
        tp.last_purchase_time
    FROM transaction_profiles tp;
    """
    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute(query)
        rows = cursor.fetchall()
        cursor.close()
        df = pd.DataFrame(rows)
        print(f"Fetched {len(df)} transaction profile records.")
        return df
    except Exception as e:
        print(f"Error fetching transaction profiles: {e}")
        return pd.DataFrame()

# --- Baseline Calculation ---
def calculate_user_baselines(behavioral_df, transactions_df):
    user_baselines = {}
    if not behavioral_df.empty:
        behavioral_grouped = behavioral_df.groupby('user_id').agg(
            avg_keystroke_count=('keystroke_count', 'mean'),
            avg_arrow_key_count=('arrow_key_count', 'mean'),
            avg_mouse_click_count=('mouse_click_count', 'mean'),
            avg_mouse_move_count=('mouse_move_count', 'mean'),
            avg_scroll_up_count=('scroll_up_count', 'mean'),
            avg_scroll_down_count=('scroll_down_count', 'mean'),
            avg_idle_count=('idle_count', 'mean'),
            avg_total_session_time=('total_session_time', 'mean'),
            behavioral_session_count=('session_id', 'nunique')
        ).reset_index()

        for _, row in behavioral_grouped.iterrows():
            user_id = row['user_id']
            if row['behavioral_session_count'] >= MIN_DATA_POINTS_BEHAVIORAL:
                user_baselines[user_id] = {
                    'avg_keystroke_count': row['avg_keystroke_count'],
                    'avg_arrow_key_count': row['avg_arrow_key_count'],
                    'avg_mouse_click_count': row['avg_mouse_click_count'],
                    'avg_mouse_move_count': row['avg_mouse_move_count'],
                    'avg_scroll_up_count': row['avg_scroll_up_count'],
                    'avg_scroll_down_count': row['avg_scroll_down_count'],
                    'avg_idle_count': row['avg_idle_count'],
                    'avg_total_session_time': row['avg_total_session_time'],
                    'behavioral_data_sufficient': True
                }
            else:
                user_baselines[user_id] = {'behavioral_data_sufficient': False}
                print(f"User {user_id}: Insufficient behavioral data.")
    if not transactions_df.empty:
        for _, row in transactions_df.iterrows():
            user_id = row['user_id']
            if user_id not in user_baselines:
                user_baselines[user_id] = {}
            if pd.notna(row['average_purchase_value']):
                user_baselines[user_id]['avg_purchase_value'] = row['average_purchase_value']
                user_baselines[user_id]['transactional_data_sufficient'] = True
            else:
                user_baselines[user_id]['transactional_data_sufficient'] = False
                print(f"User {user_id}: Insufficient transactional data.")
    print(f"Calculated baselines for {len(user_baselines)} users.")
    return user_baselines

# --- Anomaly Detection ---
def detect_anomalies(user_id, latest_behavior, latest_transaction, baselines, model):
    user_baseline = baselines.get(user_id)
    if not user_baseline:
        print(f"INFO: User {user_id} has no baseline data. Skipping anomaly detection.")
        return

    anomalies_found = []

    # --- ML-based anomaly check ---
    if latest_behavior is not None:
        features = [
            latest_behavior['keystroke_count'],
            latest_behavior['arrow_key_count'],
            latest_behavior['mouse_click_count'],
            latest_behavior['mouse_move_count'],
            latest_behavior['scroll_up_count'],
            latest_behavior['scroll_down_count'],
            latest_behavior['idle_count'],
            latest_behavior['total_session_time'],
            latest_transaction['last_purchase_amount'] if latest_transaction else 0,
            user_baseline.get('avg_purchase_value', 0)
        ]
        score = score_anomaly(model, features)
        if score > MODEL_ANOMALY_THRESHOLD:
            anomalies_found.append(f"ML Anomaly: Score={score:.4f} exceeds {MODEL_ANOMALY_THRESHOLD}")

    if anomalies_found:
        print(f"\n--- ANOMALIES DETECTED for User ID: {user_id} ---")
        if latest_behavior is not None:
            print(f"  Latest Session ID: {latest_behavior['session_id']}")
            print(f"  Latest Behavioral Data: Clicks={latest_behavior['mouse_click_count']}, Moves={latest_behavior['mouse_move_count']}, Time={latest_behavior['total_session_time']}s")
        if latest_transaction is not None:
            print(f"  Latest Transaction Amount: ${latest_transaction['last_purchase_amount']:.2f}")
        for anomaly in anomalies_found:
            print(f"  - {anomaly}")
        print("------------------------------------------")
    else:
        print(f"INFO: No anomalies detected for User ID: {user_id}.")

# --- Main Execution ---
def main():
    conn = None
    try:
        conn = get_db_connection()
        if conn is None:
            print("Exiting: Could not establish database connection.")
            return

        behavioral_df = fetch_all_behavioral_data(conn)
        transactions_df = fetch_all_transaction_profiles(conn)

        if behavioral_df.empty and transactions_df.empty:
            print("No data available. Exiting.")
            return

        user_baselines = calculate_user_baselines(behavioral_df, transactions_df)

        all_user_ids = set()
        if not behavioral_df.empty and 'user_id' in behavioral_df.columns:
            all_user_ids.update(behavioral_df['user_id'].unique())
        if not transactions_df.empty and 'user_id' in transactions_df.columns:
            all_user_ids.update(transactions_df['user_id'].unique())

        if not all_user_ids:
            print("No user IDs found. Exiting.")
            return

        # Load ML model
        model = load_anomaly_model(MODEL_PATH, input_dim=10)

        print(f"\nStarting anomaly detection for {len(all_user_ids)} unique users...")

        for user_id in all_user_ids:
            latest_behavior_for_user = behavioral_df[behavioral_df['user_id'] == user_id].sort_values(by='timestamp', ascending=False).head(1)
            latest_behavior = latest_behavior_for_user.iloc[0].to_dict() if not latest_behavior_for_user.empty else None

            latest_transaction_for_user = transactions_df[transactions_df['user_id'] == user_id].head(1)
            latest_transaction = latest_transaction_for_user.iloc[0].to_dict() if not latest_transaction_for_user.empty else None
            
            detect_anomalies(user_id, latest_behavior, latest_transaction, user_baselines, model)

    finally:
        if conn:
            conn.close()
            print("Database connection closed.")

if __name__ == "__main__":
    main()
