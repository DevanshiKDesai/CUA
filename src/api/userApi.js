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
// ❌ REMOVED: The problematic function is now gone.
// -------------------------
// export const getOrCreateUserByEmail = async (userData) => { ... };

// -------------------------
// Login user (and update location)
// -------------------------
export const loginUser = async (email, latitude, longitude) => {
  try {
    console.log(`Logging in user ${email} with lat=${latitude}, lon=${longitude}`);
    const res = await api.post('/users/login', { email, latitude, longitude });
    console.log('✅ User logged in:', res.data);
    return res.data;
  } catch (err) {
    console.error(`❌ Error logging in user ${email}:`, err.response?.data || err.message);
    throw err;
  }
};