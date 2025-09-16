import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { createUser } from '../api/userApi';

// ✅ FIX: Re-importing all your separate product lists to create a complete master list.
// This is the most critical step to ensure all products can be found by your other pages.
import { productList as mainProductList } from '../data/products';
import { products as smartphoneProducts } from '../components/Smartphone';
import { productList as shampooProducts } from '../components/KristanShampoo';
import { packingProducts, festivalProducts } from '../components/Sunglasses';

export const AuthContext = createContext();

// ✅ FIX: Combining all imported lists with your original dummy data.
const combinedProducts = [
  ...mainProductList,
  ...smartphoneProducts,
  ...shampooProducts,
  ...packingProducts,
  ...festivalProducts,
  // Your original dummy products are preserved
  { id: 'prod_1', name: 'Smart Home Speaker Echo (4th Gen)', price: 99.99, image: 'https://tse2.mm.bing.net/th/id/OIP.tWee84YWqtGNTyOGtQ-c5gHaGT?pid=Api&P=0&h=180', category: 'Electronics', isSponsored: false, inStock: true },
  { id: 'prod_2', name: 'Wireless Noise-Cancelling Headphones', price: 199.00, image: 'https://tse2.mm.bing.net/th/id/OIP.9vyg-W7sbOWhhcUXteyW6AHaHa?pid=Api&P=0&h=180', category: 'Electronics', isSponsored: false, inStock: true },
  { id: 'prod_3', name: 'Organic Green Tea (200 Bags)', price: 15.50, image: 'https://tse1.mm.bing.net/th/id/OIP.1jHGD5iio7m_enLW_mDckgHaHa?pid=Api&P=0&h=180', category: 'Groceries', isSponsored: false, inStock: true },
  { id: 'prod_4', name: 'Laptop Stand with Adjustable Height', price: 45.00, image: 'https://tse4.mm.bing.net/th/id/OIP.WBGE6Tc8OMTmVtlmwuXltgHaHW?pid=Api&P=0&h=180', category: 'Office Supplies', isSponsored: false, inStock: true },
  { id: 'prod_5', name: 'Ergonomic Office Chair', price: 250.00, image: 'https://tse3.mm.bing.net/th/id/OIP.AbiAgnftP8AgMOV2SSS7SQHaHa?pid=Api&P=0&h=180', category: 'Office Supplies', isSponsored: false, inStock: true },
  { id: 'rec1', name: 'Electric Shaver for Men/Women, Rechargeable...', price: 16.99, image: 'https://tse1.mm.bing.net/th/id/OIP.hm4xUCs2lWUkG8Igd3fUygHaHa?pid=Api&P=0&h=180', isSponsored: true, category: 'Personal Care', inStock: true },
  { id: 'rec2', name: 'Kristin Ess Hair Deep Clean Clarifying Shampoo', price: 10.00, image: 'https://tse3.mm.bing.net/th/id/OIP.8ujbZCKYYal64P76dhHQwQHaHa?pid=Api&P=0&h=180', isSponsored: true, category: 'Hair Care', inStock: true },
  { id: 'rec3', name: 'CeraVe SPF 50 Face & Body Mineral Sunscreen Stick', price: 8.50, image: 'https://tse4.mm.bing.net/th/id/OIP.tIRcfvq0THhuYrUp9NAC_QHaHa?pid=Api&P=0&h=180', isSponsored: true, category: 'Skincare', inStock: true },
  { id: 'rec4', name: 'Colgate Optic White Renewal Toothpaste', price: 5.97, image: 'https://tse2.mm.bing.net/th/id/OIP.C3cQujxpLzefeTCz639N6wHaHa?pid=Api&P=0&h=180', isSponsored: true, category: 'Oral Care', inStock: true },
  { id: 'rec5', name: 'Reusable Shopping Bags (Set of 5)', price: 12.00, image: 'https://tse1.mm.bing.net/th/id/OIP.GXGWevILTwoXWiAtrEv3ogAAAA?pid=Api&P=0&h=180', category: 'Home Goods', isSponsored: false, inStock: true },
  { id: 'rec6', name: 'Stainless Steel Water Bottle (24oz)', price: 18.00, image: 'https://tse1.mm.bing.net/th/id/OIP.bhoPmHfwGuY99MSv-okECgHaLa?pid=Api&P=0&h=180', category: 'Kitchenware', isSponsored: false, inStock: true },
  { id: 'rec7', name: 'Yoga Mat Non-Slip Eco-Friendly', price: 29.99, image: 'https://up.yimg.com/ib/th/id/OIP.5MQkBnCMrpDd390w2r2BVgHaHS?pid=Api&rs=1&c=1&qlt=95&w=119&h=117', category: 'Sports & Outdoors', isSponsored: false, inStock: true },
  { id: 'rec8', name: 'Portable Bluetooth Speaker', price: 75.00, image: 'https://up.yimg.com/ib/th/id/OIP.rNxkdzB6EsyKwx3tG_OZvAHaHa?pid=Api&rs=1&c=1&qlt=95&w=120&h=120', category: 'Electronics', isSponsored: false, inStock: true },
  { id: 'rec9', name: 'Organic Almond Milk (Half Gallon)', price: 4.29, image: 'https://up.yimg.com/ib/th/id/OIP.hE2AZtB-gka4RYqtl2qKDwHaHa?pid=Api&rs=1&c=1&qlt=95&w=121&h=121', category: 'Groceries', isSponsored: false, inStock: true },
];

// This creates the final, complete, and de-duplicated list of all products.
const ALL_AVAILABLE_PRODUCTS = Array.from(new Map(combinedProducts.map(p => [p.id, p])).values());

const initialState = {
  isAuth: false,
  user: null,
};

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(initialState);
  const [siferUserId, setSiferUserId] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [city, setCity] = useState(null);
  const [region, setRegion] = useState(null);

  const reverseGeocode = useCallback(async (lat, lon) => {
    if (!lat || !lon) return;
    const apiKey = '7584147587db66d422ef5c5369737501'; 
    const url = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Reverse geocoding failed');
      }
      const data = await response.json();
      if (data && data.length > 0) {
        const location = data[0];
        setCity(location.name || null);
        setRegion(location.state || null);
      }
    } catch (error) {
      console.error('Error during reverse geocoding:', error);
      setCity(null);
      setRegion(null);
    }
  }, []);
  
  useEffect(() => {
    if (!navigator.geolocation) {
      console.warn("Geolocation not supported by this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude);
        setLongitude(pos.coords.longitude);
        reverseGeocode(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        console.warn("Geolocation denied/unavailable:", err.message);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, [reverseGeocode]);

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

  const login = useCallback(async (email, latitude, longitude) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, latitude, longitude }),
      });

      if (!response.ok) {
        throw new Error("Login request failed");
      }

      const user = await response.json();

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

        localStorage.setItem(
          "auth_user_info",
          JSON.stringify({
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
          })
        );
        localStorage.setItem("sifer_user_id", user.user_id.toString());
        setSiferUserId(user.user_id);

        return { success: true, user };
      } else {
        return { success: false, message: "User not found" };
      }
    } catch (error) {
      console.error("Login failed:", error.message);
      return { success: false, message: error.message || "Server error" };
    }
  }, []);

  const register = useCallback(async (firstName, lastName, email) => {
    try {
      const userData = {
        first_name: firstName,
        last_name: lastName,
        email: email,
        latitude: latitude,
        longitude: longitude,
        place_name: city
      };
      const newUser = await createUser(userData);
      setAuthState({
        isAuth: true,
        user: {
          user_id: newUser.user_id,
          first_name: newUser.first_name,
          last_name: newUser.last_name,
          email: newUser.email,
        },
      });
      localStorage.setItem('auth_user_info', JSON.stringify({
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
      }));
      setSiferUserId(newUser.user_id);
      localStorage.setItem('sifer_user_id', newUser.user_id.toString());

      return { success: true, user: newUser };
    } catch (error) {
      console.error("AuthProvider: Registration failed:", error.response?.data || error.message);
      return { success: false, message: error.response?.data?.detail || "Registration failed due to server error." };
    }
  }, [latitude, longitude, city]);

  const signOut = useCallback(() => {
    setAuthState({ isAuth: false, user: null });
    localStorage.removeItem('auth_user_info');
  }, []);

  useEffect(() => {
    const storedAuthUser = localStorage.getItem('auth_user_info');
    const storedSiferId = localStorage.getItem('sifer_user_id');

    if (storedSiferId) {
        setSiferUserId(parseInt(storedSiferId, 10));
    }

    if (storedAuthUser && storedSiferId) {
      try {
        const user = JSON.parse(storedAuthUser);
        setAuthState({
          isAuth: true,
          user: {
            user_id: parseInt(storedSiferId, 10),
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
          },
        });
      } catch (e) {
        console.error("AuthProvider: Failed to restore auth state from localStorage:", e);
        localStorage.removeItem('auth_user_info');
      }
    }
  }, []);

  const contextValue = useMemo(() => ({
    cartItems,
    cartCount,
    addToCart,
    updateQuantity,
    siferUserId,
    removeItem,
    clearCart,
    subtotal,
    shipping,
    taxes,
    savings,
    estimatedTotal,
    allAvailableProducts: ALL_AVAILABLE_PRODUCTS,
    authState,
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
    city,
    region,
    latitude,
    longitude,
  }), [cartItems, cartCount, addToCart, updateQuantity, siferUserId, removeItem, clearCart, subtotal, shipping, taxes, savings, estimatedTotal, authState, signin, setSign, cartOpen, setCart, email, setEmail, isMenuOpen, handleChange, handleSearch, search, setDetails, productDetails, login, register, signOut, city, region, latitude, longitude]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
