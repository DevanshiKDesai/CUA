// File: src/api/sessionApi.js

import axios from 'axios';

// Create an Axios instance for session-related API calls
const api = axios.create({
    baseURL: 'http://127.0.0.1:8000', // IMPORTANT: Change this to your deployed backend URL if needed
});

/**
 * Sends data to create a new session for a given user.
 * The backend will generate the session_id.
 * Corresponds to POST /sessions/ on the backend.
 * @param {object} sessionData - Object containing the user_id for the session.
 * @returns {Promise<object>} The created session data from the backend (including session_id).
 */
export const createSession = async (sessionData) => {
    try {
        console.log('Attempting to create session with data:', sessionData);
        const res = await api.post('/sessions/', sessionData); 
        console.log('✅ Session created successfully:', res.data);
        return res.data;
    } catch (err) {
        console.error('❌ Error creating session:', err.response?.data || err.message);
        throw err;
    }
};

/**
 * Sends a request to end an existing session.
 * Corresponds to PATCH /sessions/{session_id}/end on the backend.
 * @param {string} sessionId - The unique ID of the session to end.
 * @returns {Promise<object>} The updated session data from the backend.
 */
export const endSession = async (sessionId) => {
    try {
        console.log(`Attempting to end session with ID: ${sessionId}`);
        const res = await api.patch(`/sessions/${sessionId}/end`); 
        console.log('✅ Session ended successfully:', res.data);
        return res.data;
    } catch (err) {
        console.error(`❌ Error ending session with ID ${sessionId}:`, err.response?.data || err.message);
        throw err;
    }
};

/**
 * Fetches a session's details by its ID.
 * Corresponds to GET /sessions/{session_id} on the backend.
 * @param {string} sessionId - The ID of the session to fetch.
 * @returns {Promise<object>} The session data from the backend.
 */
export const getSession = async (sessionId) => {
    try {
        console.log(`Attempting to fetch session with ID: ${sessionId}`);
        const res = await api.get(`/sessions/${sessionId}`); 
        console.log('✅ Session fetched successfully:', res.data);
        return res.data;
    } catch (err) {
        console.error(`❌ Error fetching session with ID ${sessionId}:`, err.response?.data || err.message);
        throw err;
    }
};

