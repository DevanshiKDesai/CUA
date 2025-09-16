// File: src/api/behaviorApi.js

import axios from 'axios';

// Create an Axios instance with the base URL of your FastAPI backend
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000', // Change this to your deployed backend if needed
});

// Function to send behavioral data to the backend
export const sendBehavioralData = async (data) => {
  try {
    const res = await api.post('/behavioral_events/', data);
    console.log('✅ Behavior data sent:', res.data);
    return res.data;
  } catch (err) {
    console.error('❌ Error sending behavior data:', err.response?.data || err.message);
    throw err;
  }
};