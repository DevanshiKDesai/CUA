import React from "react";

import { Route, Routes } from "react-router-dom";

import Home from "./Home";

import { Cart } from "./Cart";

import Signin from "../form/Signin";

import AccountCreateForm from "../form/AccountCreateForm";

import OtpForm from "../form/OtpForm";

import Pin from "../form/Pin";

import {Checkout} from "./Checkout";

import SearchResults from "./SearchResults";

import  Product5  from "./Sunglasses";

import Product4 from "./KristanShampoo";

import ProductDetails from "./ProductDetails";

import Login from "../form/Login";


import CategoryProductsPage from "../pages/CategoryProductsPage";

import ReorderDetails from "./ReorderDetails";

import Navbar from "./Navbar";


export const Allroutes = () => {

  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/home/cart" element={<Cart />} />

      <Route path="/product/:id" element={<ProductDetails />} />

      <Route path="/search" element={<SearchResults />} />

      <Route path="/account/signUp" element={<Signin />} />

      <Route path="/account/create" element={<AccountCreateForm />} />

      <Route path="/account/otp" element={<OtpForm />} />

      <Route path="/account/login" element={<Login />} />

      <Route path="/account/verify" element={<Pin />} />

{/* REORDERED: Place the specific '/product/checkout' route BEFORE the general '/product/:id' route */}
      <Route path="/product/checkout" element={<Checkout />} /> {/* Specific checkout route */}
      <Route path="/product/:id" element={<ProductDetails />} /> {/* General product detail route */}


      <Route path="/freq" element={<Product4 />} />

      <Route path="/reorder-details/" element={<ReorderDetails />} />
 
      <Route path="/category/:categoryName" element={<CategoryProductsPage />} />

      <Route path="/festival" element={<Product5 pageType="festival" />} />
<Route path="/packing" element={<Product5 pageType="packing" />} />
<Route path="/product-details/:id" element={<ProductDetails />} />



    </Routes>

  );

};