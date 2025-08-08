// src/AuthContext/AuthProvider.jsx
import React, { createContext, useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types'; 

// Import user API functions
import { createUser, getUserByEmail } from '../api/userApi';

// AuthContext is created here and will be exported
export const AuthContext = createContext();

// --- Dummy Product Data for Demonstration (remains unchanged) ---
const ALL_AVAILABLE_PRODUCTS = [
  {
    id: 'prod_1', name: 'Smart Home Speaker Echo (4th Gen)', price: 99.99, image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTEHwOypoMkmmTOHZDaW6YAY49vg-0VEUEiEwGHYlR45FOjXt7Ic1wLm4I8Z0tALy-PMENF87ruaBOyhZVCRakXbQCISB-4zaOHMMEke_mk_OkFfbQ6tpz6', category: 'Electronics', isSponsored: false
  },
  {
    id: 'prod_2', name: 'Wireless Noise-Cancelling Headphones', price: 199.00, image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-max-select-202409-blue_FV1?wid=976&hei=916&fmt=jpeg&qlt=90&.v=azQxRkVJKzd6V3J0aGNqWFhLMzBmaVZsckZUTTZZd1pFb3lRTGNlYkF0Yy9BSXRGSWdwVEs0NXdLd3JPRVQ3TGROL2hTdHRlcnVBMFhCNlFSVHgrS01jL2RQeWJYZ1FmWXUzRFBMSzJrTlJTZy9JeUNjV2pzbzd6anYzTldHVWw', category: 'Electronics', isSponsored: false
  },
  {
    id: 'prod_3', name: 'Organic Green Tea (200 Bags)', price: 15.50, image: 'https://m.media-amazon.com/images/I/41kmG9FbeCL._SX300_SY300_QL70_FMwebp_.jpg', category: 'Groceries', isSponsored: false
  },
  {
    id: 'prod_4', name: 'Laptop Stand with Adjustable Height', price: 45.00, image: 'https://m.media-amazon.com/images/I/51tmSHBx7PL._SX300_SY300_QL70_FMwebp_.jpg', category: 'Office Supplies', isSponsored: false
  },
  {
    id: 'prod_5', name: 'Ergonomic Office Chair', price: 250.00, image: 'https://in.steelcase.com/cdn/shop/products/Series_1_Seagull_Nickel_Otto_Ash_HD_Front_2000x.jpg?v=1747895198', category: 'Office Supplies', isSponsored: false
  },
  {
    id: 'rec1', name: 'Electric Shaver for Men/Women, Rechargeable...', price: 16.99, image: 'https://m.media-amazon.com/images/I/41HIzEW0qmL._SX300_SY300_QL70_FMwebp_.jpg', isSponsored: true, category: 'Personal Care'
  },
  {
    id: 'rec2', name: 'Kristin Ess Hair Deep Clean Clarifying Shampoo', price: 10.00, image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRLTTlKr5nIJrM-8AK4Qy0o-cfsyb3n7ymVWFLbP41HyHDMXJCwUb_sAi9cBbyTr-UTws5TXDV_e3ou_zS-IOmBBjC6_ODeMBohxQoXXN1Rod0KlQ3wrG3CzAI', isSponsored: true, category: 'Hair Care'
  },
  {
    id: 'rec3', name: 'CeraVe SPF 50 Face & Body Mineral Sunscreen Stick', price: 8.50, image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRxvVDmKgN2fPxHKmfeqb6kd5q5EkItirmjSQ6RL1IJVNJ7VTcgT4XqTp7oekRjRZPTCtUnKyXXjDaBi0mT9JI0FAW51BGBqFAhM8DPICPQAisDKrmp2jjgeKQ', isSponsored: true, category: 'Skincare'
  },
  {
    id: 'rec4', name: 'Colgate Optic White Renewal Toothpaste', price: 5.97, image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRR3vPX8g89L9dJb-l-nh6xQMROgRF6FyVBKsJc2h7GTa7ayl_kQHtE-gn-HwE8mNGyoDwPbeH6oSVvCHwJfzvobtnQGw3t720_9jNVa-lANPK5BleZHgRF0A', isSponsored: true, category: 'Oral Care'
  },
  {
    id: 'rec5', name: 'Reusable Shopping Bags (Set of 5)', price: 12.00, image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRm45BKJbFhuNbcO5Dd8HqJ0o1FuqlPPBChiS1CuzRd3QjUWJ8YthA2mC1GHB7i4O7dFNauDPQcaPVhoMKin5R_OhlcaGirLZRXSRRI2sM', category: 'Home Goods', isSponsored: false
  },
  {
    id: 'rec6', name: 'Stainless Steel Water Bottle (24oz)', price: 18.00, image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRf9ilHHaAQTfbZpj8Jkz-86MdAcm7xQyvZgPY9pORyCajPLr8iLhBkvqbJfKt686qilc_K-nZhR0sfP9ZvmEGMuHtfjvi1fYKpHq97XlQp9-pdcz2fPgUy8g', category: 'Kitchenware', isSponsored: false
  },
  {
    id: 'rec7', name: 'Yoga Mat Non-Slip Eco-Friendly', price: 29.99, image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQzdI1xk6ZLWCp5yB2lHDy9EehcujvOMXhDk_gaWGw_5u_g_ZrANBkfydZo-LKYbK9xa_--NbjePMj3nu3hgrlaafNke8Fu-SadISPDMrCmiUO0k_GRcoHxbQ', category: 'Sports & Outdoors', isSponsored: false
  },
  {
    id: 'rec8', name: 'Portable Bluetooth Speaker', price: 75.00, image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSXbMl3vwN627n64e1-7TsE2_Pit3_-kctGbSgG3aN5_gSxv1ar5PaNYA6nZR8DwDbPUYEcjjeLMz5fG7DiN56FVwz3Ulpey0bbeZzRNFAz-ADoNeX91FN4acQ', category: 'Electronics', isSponsored: false
  },
  {
    id: 'rec9', name: 'Organic Almond Milk (Half Gallon)', price: 4.29, image: 'https://www.kroger.com/product/images/large/front/0001111009999', category: 'Groceries', isSponsored: false
  },
];
// --- End Dummy Product Data ---


export const AuthProvider = ({ children }) => {
  // authState initializes to false. It will only be set to true upon successful login/registration.
  const [authState, setAuthState] = useState({ isAuth: false, user: null });

  // Cart-related states and functions (remain unchanged)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('walmart_clone_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Failed to load cart from local storage:", error);
      return [];
    }
  });

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const [subtotal, setSubtotal] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [taxes, setTaxes] = useState(0);
  const [savings, setSavings] = useState(0);
  const [estimatedTotal, setEstimatedTotal] = useState(0);

  const addToCart = useCallback((product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1, category: product.category || 'misc' }];
      }
    });
  }, []);

  const updateQuantity = useCallback((productId, change) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item =>
        item.id === productId ? { ...item, quantity: Math.max(0, item.quantity + change) } : item
      );
      return updatedItems.filter(item => item.quantity > 0);
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setSubtotal(0);
    setShipping(0);
    setTaxes(0);
    setSavings(0);
    setEstimatedTotal(0);
    localStorage.removeItem('walmart_clone_cart');
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('walmart_clone_cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Failed to save cart to local storage:", error);
    }
  }, [cartItems]);

  useEffect(() => {
    const newSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const newSavings = 0;
    const newShipping = newSubtotal < 35 && newSubtotal > 0 ? 7.99 : 0;
    const newTaxesRate = 0.08;
    const newTaxes = (newSubtotal - newSavings + newShipping) * newTaxesRate;
    const newEstimatedTotal = newSubtotal - newSavings + newShipping + newTaxes;

    setSubtotal(newSubtotal);
    setSavings(newSavings);
    setShipping(newShipping);
    setTaxes(newTaxes);
    setEstimatedTotal(newEstimatedTotal);
  }, [cartItems]);

  // UI-related states and functions (remain unchanged)
  const [signin, setSignState] = useState(false); 
  const [cartOpen, setCartOpen] = useState(false); 
  const [isMenuOpen, setMenuOpen] = useState(false); 
  const [search, setSearchQuery] = useState(''); 
  const [productDetails, setProductDetailsState] = useState({ 
    image: "",
    title: null,
    price: null
  });
  const [email, setEmailState] = useState(""); 

  const setDetails = useCallback((image, title, price) => {
    setProductDetailsState({ image: image, title: title, price: price });
  }, []);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleChange = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const setSign = useCallback((value) => {
    setSignState(value);
  }, []);

  const setCart = useCallback((value) => {
    setCartOpen(value);
  }, []);

  const setEmail = useCallback((value) => {
    setEmailState(value);
  }, []);

  // Authentication functions
  const login = useCallback(async (email) => {
    try {
      const user = await getUserByEmail(email);
      if (user) {
        setAuthState({
          isAuth: true,
          user: {
            user_id: user.user_id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
          },
        });
        // Persist auth_user_info and update sifer_user_id upon successful login
        localStorage.setItem('auth_user_info', JSON.stringify({
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
        }));
        localStorage.setItem('sifer_user_id', user.user_id.toString()); // Ensure it's a string
        console.log("AuthProvider: Login successful. UI auth state set. localStorage sifer_user_id updated to:", user.user_id);
        return { success: true, user };
      } else {
        return { success: false, message: "User not found with this email." };
      }
    } catch (error) {
      console.error("AuthProvider: Login failed:", error.response?.data || error.message);
      return { success: false, message: error.response?.data?.detail || "Login failed due to server error." };
    }
  }, []);

  const register = useCallback(async (firstName, lastName, email) => {
    try {
      const newUser = await createUser({ first_name: firstName, last_name: lastName, email: email });
      setAuthState({
        isAuth: true,
        user: {
          user_id: newUser.user_id,
          first_name: newUser.first_name,
          last_name: newUser.last_name,
          email: newUser.email,
        },
      });
      // Persist auth_user_info and update sifer_user_id upon successful registration
      localStorage.setItem('auth_user_info', JSON.stringify({
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
      }));
      localStorage.setItem('sifer_user_id', newUser.user_id.toString()); // Ensure it's a string
      console.log("AuthProvider: Registration successful. UI auth state set. localStorage sifer_user_id updated to:", newUser.user_id);
      return { success: true, user: newUser };
    } catch (error) {
      console.error("AuthProvider: Registration failed:", error.response?.data || error.message);
      return { success: false, message: error.response?.data?.detail || "Registration failed due to server error." };
    }
  }, []);

  const signOut = useCallback(() => {
    setAuthState({ isAuth: false, user: null });
    localStorage.removeItem('auth_user_info'); // Clear authenticated user info
    localStorage.removeItem('walmart_clone_cart'); // Clear cart on sign out
    // DO NOT remove sifer_user_id here, it's for tracking, not UI auth state
    console.log("AuthProvider: User signed out. UI auth state cleared. sifer_user_id retained for tracking.");
  }, [setCartItems]);

  // Effect to restore authentication state from localStorage (only based on auth_user_info)
  useEffect(() => {
    const storedAuthUser = localStorage.getItem('auth_user_info');
    console.log("AuthProvider: Initializing/Re-rendering. Checking localStorage for 'auth_user_info':", storedAuthUser);
    if (storedAuthUser) {
      try {
        const user = JSON.parse(storedAuthUser);
        const siferUserId = localStorage.getItem('sifer_user_id'); 
        
        setAuthState({
          isAuth: true,
          user: {
            user_id: siferUserId ? parseInt(siferUserId, 10) : null, 
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
          },
        });
        console.log("AuthProvider: Restored authentication state from localStorage. User:", user.email, "Sifer ID:", siferUserId);
      } catch (e) {
        console.error("AuthProvider: Failed to restore auth state from localStorage:", e);
        localStorage.removeItem('auth_user_info'); // Clear corrupted data
      }
    } else {
        console.log("AuthProvider: No 'auth_user_info' found in localStorage. UI is not authenticated.");
    }
  }, []); 

  // Consolidated context value
  const contextValue = {
    cartItems,
    cartCount,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    shipping,
    taxes,
    savings,
    estimatedTotal,
    allAvailableProducts: ALL_AVAILABLE_PRODUCTS,
    authState, // This will be reactive
    signin,
    setSign,
    cart: cartOpen, 
    setCart,
    email,
    setEmail,
    isMenuOpen,
    handleChange,
    handleSearch,
    search,
    setDetails,
    productDetails,
    login,
    register,
    signOut,
  };

  console.log("AuthProvider: Current authState:", authState);
  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// PropTypes for AuthProvider
AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

