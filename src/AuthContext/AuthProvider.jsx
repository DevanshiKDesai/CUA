// src/AuthContext/AuthProvider.jsx
import React, { createContext, useState, useEffect } from 'react';

// AuthContext is a named export, correctly created here.
export const AuthContext = createContext();

// --- Dummy Product Data for Demonstration ---
// In a real application, this data would typically come from a database or API.
// It's defined here for demonstration purposes to enable category-based recommendations.
const ALL_AVAILABLE_PRODUCTS = [
  {
    id: 'prod_1', name: 'Smart Home Speaker Echo (4th Gen)', price: 99.99, image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTEHwOypoMkmmTOHZDaW6YAY49vg-0VEUEiEwGHYlR45FOjXt7Ic1wLm4I8Z0tALy-PMENF87ruaBOyhZVCRakXbQCISB-4zaOHMMEke_mk_OkDfbQ6tpz6', category: 'Electronics', isSponsored: false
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
    id: 'rec7', name: 'Yoga Mat Non-Slip Eco-Friendly', price: 29.99, image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQzdI1xk6ZLWCp5yB2lHDy9EehcujvOMXhDk_gaWGw_5u_g_ZrANBkfydZo-LKYbK9xa_--NbjePMj3nu3hgrlaafNke8Fu-SadISPDMrCmiUO0k-GRcoHxbQ', category: 'Sports & Outdoors', isSponsored: false
  },
  {
    id: 'rec8', name: 'Portable Bluetooth Speaker', price: 75.00, image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSXbMl3vwN627n64e1-7TsE2_Pit3_-kctGbSgG3aN5_gSxv1ar5PaNYA6nZR8DwDbPUYEcjjeLMz5fG7DiN56FVwz3Ulpey0bbeZzRNFAz-ADoNeX91FNacQ', category: 'Electronics', isSponsored: false
  },
  {
    id: 'rec9', name: 'Organic Almond Milk (Half Gallon)', price: 4.29, image: 'https://www.kroger.com/product/images/large/front/0001111009999', category: 'Groceries', isSponsored: false
  },
];
// --- End Dummy Product Data ---


export const AuthProvider = ({ children }) => {
  // State for user authentication status (used by Cart component for navigation)
  const [authState, setAuthState] = useState({
    isAuth: false,
    user: null,
  });

  // State for managing items in the shopping cart
  const [cartItems, setCartItems] = useState([]);

  // Derived state: Calculates the total number of items in the cart
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // States for various cost calculations in the cart summary
  const [subtotal, setSubtotal] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [taxes, setTaxes] = useState(0);
  const [savings, setSavings] = useState(0);
  const [estimatedTotal, setEstimatedTotal] = useState(0);

  // Function to add a product to the cart
  const addToCart = (product) => {
    setCartItems(prevItems => {
      // Check if the item already exists in the cart
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        // If it exists, increment its quantity
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // If it's a new item, add it with quantity 1
        // Ensure the product has a 'category' for dynamic recommendations
        return [...prevItems, { ...product, quantity: 1, category: product.category || 'misc' }];
      }
    });
  };

  // Function to update the quantity of a product in the cart
  const updateQuantity = (productId, change) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item =>
        item.id === productId ? { ...item, quantity: Math.max(0, item.quantity + change) } : item
      );
      // Remove items if their quantity drops to 0
      return updatedItems.filter(item => item.quantity > 0);
    });
  };

  // Function to remove an item completely from the cart
  const removeItem = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  /**
   * @description Clears all items from the cart and resets all related cost states.
   * This function is crucial for the "Clear Cart" button functionality.
   */
  const clearCart = () => {
    setCartItems([]);
    setSubtotal(0);
    setShipping(0);
    setTaxes(0);
    setSavings(0);
    setEstimatedTotal(0);
    // Also clear from local storage
    localStorage.removeItem('walmart_clone_cart');
  };

  // Effect hook to load cart items from local storage on component mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('walmart_clone_cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error("Failed to load cart from local storage:", error);
      setCartItems([]); // Reset cart if loading fails to prevent errors
    }
  }, []); // Runs only once on initial render

  // Effect hook to save cart items to local storage whenever cartItems changes
  useEffect(() => {
    try {
      localStorage.setItem('walmart_clone_cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Failed to save cart to local storage:", error);
    }
  }, [cartItems]); // Runs whenever cartItems array changes

  // Effect hook to recalculate cart totals (subtotal, shipping, taxes, estimated total)
  useEffect(() => {
    const newSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const newSavings = 0; // Placeholder for potential savings/discounts, e.g., from coupons
    const newShipping = newSubtotal < 35 && newSubtotal > 0 ? 7.99 : 0; // Free shipping over $35, but charge if subtotal is positive and below threshold
    const newTaxesRate = 0.08; // 8% tax rate
    // Taxes are typically calculated on subtotal + shipping (before savings, or after savings)
    const newTaxes = (newSubtotal - newSavings + newShipping) * newTaxesRate;
    const newEstimatedTotal = newSubtotal - newSavings + newShipping + newTaxes;

    setSubtotal(newSubtotal);
    setSavings(newSavings);
    setShipping(newShipping);
    setTaxes(newTaxes);
    setEstimatedTotal(newEstimatedTotal);
  }, [cartItems]); // Recalculates whenever cartItems change

  // --- Your original authentication/user-related states and functions ---
  // These states are kept as they were, responsible for user auth and UI elements.
  const [signin, setSign1] = useState(false); // Controls a sign-in modal/panel visibility
  const [auth, setAuth1] = useState(false); // Indicates if user is authenticated/logged in
  const [cart, setCart1] = useState(false); // Controls a cart modal/panel visibility (if you have a cart modal)
  const [email, setEmail1] = useState(""); // User's email
  const [name, setName1] = useState(""); // User's name
  const [password, setPassword1] = useState(""); // User's password (should not be stored this way in a real app)
  const [number, setNumber1] = useState(""); // User's phone number
  const [isMenuOpen, setMenuOpen] = useState(false); // Controls general menu visibility
  const [search, searchItem] = useState(''); // Current search query
  const [productDetails, steProductDetails] = useState({ // State for detailed view of a product
    image: "",
    title: null,
    price: null
  });

  // Function to set product details for display
  function setDetails(image, title, price) {
    steProductDetails({ ...productDetails, image: image, title: title, price: price });
  }

  // Function to handle search input
  function handleSearch(search) {
    searchItem(search);
  }

  // Function to toggle menu visibility
  const handleChange = () => {
    setMenuOpen((prev) => !prev);
  };

  // Corrected setSign function to accept a boolean value
  function setSign(value) {
    setSign1(value); // Now directly sets the boolean state
  }

  // MODIFIED: This function now updates both the 'auth' state and 'authState.isAuth'
  function setAuth() {
    setAuth1((prev) => {
      const newAuthStatus = !prev; // Toggle auth status
      // Update authState.isAuth to reflect the new auth status
      setAuthState(currentAuthState => ({
        ...currentAuthState,
        isAuth: newAuthStatus,
      }));
      return newAuthStatus;
    });
  }

  function setCart() {
    setCart1((prev) => !prev);
  }

  // The email will only be saved to localStorage when the account is actually created (via setName) or logged in.
  function setEmail(email) {
    setEmail1(email);
  }

  // MODIFIED: Function to set user name and password, now explicitly accepts emailToStore.
  // This ensures the correct email is saved with user-info at account creation time.
  // IMPORTANT: You should call setAuth() or setAuthState({isAuth: true, user: {email: emailToStore}})
  // inside your actual login/signup success logic, not necessarily here,
  // unless this setName function is directly tied to a successful login.
  function setName(n, password, emailToStore) { // Added emailToStore parameter
    setName1(n);
    setPassword1(password);
    localStorage.setItem("name", JSON.stringify({ n }));
    localStorage.setItem("user-passowrd", JSON.stringify({ password }));
    // Store user info with the explicitly passed email
    localStorage.setItem("user-info", JSON.stringify({ email: emailToStore }));

    // CONSIDERATION: If setName is called upon successful login/signup,
    // you might want to call setAuth() or setAuthState(true) here too.
    // For now, I've primarily updated the setAuth() function itself.
  }

  // Function to set user phone number
  function setNumber(n) {
    setNumber1(n);
  }

  // MODIFIED: This function now updates both the 'auth' state and 'authState.isAuth' to false on signOut
  function signOut() {
    setAuth1(false); // Set authentication status to false
    setName1(""); // Clear user name
    // Also reset authState.isAuth to false
    setAuthState(currentAuthState => ({
      ...currentAuthState,
      isAuth: false,
      user: null, // Clear user info from authState
    }));
    // Remove user-related data from local storage
    localStorage.removeItem("user-info");
    localStorage.removeItem("name");
    localStorage.removeItem("user-passowrd");
  }

  // Consolidated object of all states and functions to be provided by the context
  const contextValue = {
    // Cart-related values and functions
    cartItems,
    cartCount,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart, // Expose the clearCart function
    subtotal,
    shipping,
    taxes,
    savings,
    estimatedTotal,
    allAvailableProducts: ALL_AVAILABLE_PRODUCTS, // Expose all products for recommendations

    // Authentication and UI-related values and functions
    authState,      // Now correctly updated by setAuth and signOut
    setAuthState,   // Still exposed if needed for direct updates elsewhere
    signin,
    auth,           // This state is still exposed, now tied to authState.isAuth via setAuth/signOut
    setSign,
    setAuth,        // Modified to also update authState.isAuth
    cart,
    setCart,
    email,
    setEmail,
    name,
    setName,
    setNumber,
    number,
    handleChange,
    isMenuOpen,
    handleSearch,
    search,
    setDetails,
    productDetails,
    signOut         // Modified to also update authState.isAuth
  };

  return (
    // Provide the contextValue to all children components
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
