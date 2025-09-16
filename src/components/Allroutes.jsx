import React from "react";
import { Route, Routes, Link } from "react-router-dom"; 
import Home from "./Home";
import { Cart } from "./Cart";
import Checkout from "./Checkout";
import SearchResults from "./SearchResults";
import ProductDetails from "./ProductDetails";
import OrderConfirmation from "./OrderConfirmation";
import Signin from "../form/Signin";
import AccountCreateForm from "../form/AccountCreateForm";
import Login from "../form/Login";
import CategoryProductsPage from "../pages/CategoryProductsPage";
import Product5 from "./Sunglasses";
import Product4 from "./KristanShampoo";
import ReorderDetails from "./ReorderDetails";

// ✅ This small component will be shown for any URL that doesn't exist.
// This prevents the blank white screen.
const InlineNotFound = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '80px', padding: '20px' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>404 - Page Not Found</h1>
      <p style={{ fontSize: '1.2rem', marginTop: '10px' }}>The page you are looking for does not exist.</p>
      <Link to="/" style={{ color: '#2b6cb0', textDecoration: 'underline', marginTop: '20px', display: 'inline-block' }}>
        Go back to Home
      </Link>
    </div>
  );
};

export const Allroutes = () => {
  return (
    <Routes>
      {/* All your specific, valid routes must come first */}
      <Route path="/" element={<Home />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/search" element={<SearchResults />} />
      
      {/* Dynamic Routes */}
      <Route path="/product/:productId" element={<ProductDetails />} />
      <Route path="/category/:categoryName" element={<CategoryProductsPage />} />
      
      {/* Other routes */}
      <Route path="/home/cart" element={<Cart />} />
      <Route path="/account/signUp" element={<Signin />} />
      <Route path="/account/create" element={<AccountCreateForm />} />
      <Route path="/account/login" element={<Login />} />
      <Route path="/order-confirmation" element={<OrderConfirmation />} />
      <Route path="/freq" element={<Product4 />} />
      <Route path="/reorder-details/" element={<ReorderDetails />} />
      <Route path="/festival" element={<Product5 pageType="festival" />} />
      <Route path="/packing" element={<Product5 pageType="packing" />} />

      {/* ✅ The catch-all route. This MUST be the last route in the list. */}
      {/* It will only be used if NO other route above matches. */}
      <Route path="*" element={<InlineNotFound />} />
    </Routes>
  );
};
