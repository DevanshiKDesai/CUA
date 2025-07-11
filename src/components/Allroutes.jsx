// src/components/Allroutes.jsx

import React from "react";
import { Route, Routes } from "react-router-dom";

// Components located in the same directory (src/components/)
import Home from "./Home"; 
import { Cart } from "./Cart"; 
import Checkout from "./Checkout"; 
import SearchResults from "./SearchResults";
import Product5 from "./Sunglasses"; 
import Product4 from "./KristanShampoo"; 
import ProductDetails from "./ProductDetails";
import ReorderDetails from "./ReorderDetails";

// Components located in src/form/
import Signin from "../form/Signin"; 
import AccountCreateForm from "../form/AccountCreateForm"; 
import Login from "../form/Login"; 

// Components located in src/pages/
import CategoryProductsPage from "../pages/CategoryProductsPage";

export const Allroutes = () => {
  return (
    <Routes>
      {/* Core Application Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/home/cart" element={<Cart />} />
      <Route path="/product/checkout" element={<Checkout />} />
      <Route path="/product/:id" element={<ProductDetails />} /> 
      <Route path="/search" element={<SearchResults />} />
      
      {/* Authentication & Account Management Routes */}
      <Route path="/account/signUp" element={<Signin />} /> 
      <Route path="/account/create" element={<AccountCreateForm />} />
      <Route path="/account/login" element={<Login />} />
      
      {/* Other Specific Product/Category Routes */}
      <Route path="/freq" element={<Product4 />} />
      <Route path="/reorder-details/" element={<ReorderDetails />} />
      <Route path="/category/:categoryName" element={<CategoryProductsPage />} />
      <Route path="/festival" element={<Product5 pageType="festival" />} />
      <Route path="/packing" element={<Product5 pageType="packing" />} />
    </Routes>
  );
};
