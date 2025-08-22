// // File: src/api/userApi.js

// import axios from 'axios';

// // Create an Axios instance for user-related API calls
// const api = axios.create({
//     baseURL: 'http://127.0.0.1:8000', // IMPORTANT: Change this to your deployed backend URL if needed
// });

// /**
//  * Sends data to create a new user.
//  * Corresponds to POST /users/ on the backend.
//  * @param {object} userData - Object containing user's first_name, last_name, and email.
//  * @returns {Promise<object>} The created user data from the backend.
//  */
// export const createUser = async (userData) => {
//     try {
//         console.log('Attempting to create user with data:', userData);
//         const res = await api.post('/users/', userData); 
//         console.log('✅ User created successfully:', res.data);
//         return res.data;
//     } catch (err) {
//         console.error('❌ Error creating user:', err.response?.data || err.message);
//         throw err; // Re-throw for further handling in the calling component/logic
//     }
// };

// /**
//  * Fetches a user's details by their ID.
//  * Corresponds to GET /users/{user_id} on the backend.
//  * @param {number} userId - The ID of the user to fetch.
//  * @returns {Promise<object>} The user data from the backend.
//  */
// export const getUser = async (userId) => {
//     try {
//         console.log(`Attempting to fetch user with ID: ${userId}`);
//         const res = await api.get(`/users/${userId}`); 
//         console.log('✅ User fetched successfully:', res.data);
//         return res.data;
//     } catch (err) {
//         console.error(`❌ Error fetching user with ID ${userId}:`, err.response?.data || err.message);
//         throw err;
//     }
// };

// /**
//  * Fetches a user's details by their email address.
//  * Corresponds to GET /users/by-email/{email} on the backend.
//  * @param {string} email - The email address of the user to fetch.
//  * @returns {Promise<object>} The user data from the backend.
//  */
// export const getUserByEmail = async (email) => {
//     try {
//         console.log(`Attempting to fetch user by email: ${email}`);
//         const res = await api.get(`/users/by-email/${email}`); 
//         console.log('✅ User fetched by email successfully:', res.data);
//         return res.data;
//     } catch (err) {
//         console.error(`❌ Error fetching user by email ${email}:`, err.response?.data || err.message);
//         throw err;
//     }
// };

// src/api/userApi.js

import axios from 'axios';

// Axios instance
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000', // update if backend runs elsewhere
});

// -------------------------
// Create user
// -------------------------
export const createUser = async (userData) => {
  try {
    console.log('Attempting to create user:', userData);
    const res = await api.post('/users/', userData);
    console.log('✅ User created:', res.data);
    return res.data;
  } catch (err) {
    console.error('❌ Error creating user:', err.response?.data || err.message);
    throw err;
  }
};

// -------------------------
// Get user by ID
// -------------------------
export const getUser = async (userId) => {
  try {
    console.log(`Fetching user with ID: ${userId}`);
    const res = await api.get(`/users/${userId}`);
    console.log('✅ User fetched:', res.data);
    return res.data;
  } catch (err) {
    console.error(`❌ Error fetching user ID ${userId}:`, err.response?.data || err.message);
    throw err;
  }
};

// -------------------------
// Get user by email
// -------------------------
export const getUserByEmail = async (email) => {
  try {
    console.log(`Fetching user by email: ${email}`);
    const res = await api.get(`/users/by-email/${email}`);
    console.log('✅ User fetched by email:', res.data);
    return res.data;
  } catch (err) {
    console.error(`❌ Error fetching user by email ${email}:`, err.response?.data || err.message);
    throw err;
  }
};

// -------------------------
// Get OR Create user by email
// -------------------------
export const getOrCreateUserByEmail = async (userData) => {
  try {
    // 1. Try to fetch
    return await getUserByEmail(userData.email);
  } catch (err) {
    if (err.response && err.response.status === 404) {
      console.log(`User not found, creating new one: ${userData.email}`);
      // 2. If not found, create
      return await createUser(userData);
    }
    throw err; // rethrow other errors
  }
};
