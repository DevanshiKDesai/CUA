// File: src/api/transactionApi.js

import axios from 'axios';

// Create an Axios instance for transaction-related API calls
const api = axios.create({
    baseURL: 'http://127.0.0.1:8000', // IMPORTANT: Change this to your deployed backend URL if needed
});

/**
 * Sends data to create or update a user's transaction profile.
 * The backend handles whether it's a new creation or an update for a given user_id.
 * Corresponds to POST /transactions/ on the backend.
 * @param {object} profileData - Object containing user_id and transaction metrics.
 * @returns {Promise<object>} The created/updated transaction profile data from the backend.
 */
export const createOrUpdateTransactionProfile = async (profileData) => {
    try {
        console.log('Attempting to create/update transaction profile with data:', profileData);
        const res = await api.post('/transactions/', profileData); 
        console.log('✅ Transaction profile processed successfully:', res.data);
        return res.data;
    } catch (err) {
        console.error('❌ Error processing transaction profile:', err.response?.data || err.message);
        throw err;
    }
};

/**
 * Fetches a user's transaction profile by their user ID.
 * Corresponds to GET /transactions/{user_id} on the backend.
 * @param {number} userId - The ID of the user whose profile to fetch.
 * @returns {Promise<object>} The transaction profile data from the backend.
 */
export const getTransactionProfile = async (userId) => {
    try {
        console.log(`Attempting to fetch transaction profile for user ID: ${userId}`);
        const res = await api.get(`/transactions/${userId}`); 
        console.log('✅ Transaction profile fetched successfully:', res.data);
        return res.data;
    } catch (err) {
        console.error(`❌ Error fetching transaction profile for user ID ${userId}:`, err.response?.data || err.message);
        throw err;
    }
};
