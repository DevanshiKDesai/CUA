// src/components/Home.jsx

import React from 'react'
import { Main } from '../pages/HeaderSection'
import ProductListLoop from "../pages/ProductListLoop";
import { LineHorizontal } from './LineHorizontal'
import Product2 from './Smartphone'
import Product4 from './KristanShampoo'
import Product5 from './Sunglasses'
import { Product6 } from './Icons'
import Heading4 from '../pages/CreditOffer'
import Product7 from '../pages/NewArrivals'


const Home = () => {
  return (
    <>
    
    <Main />
      <ProductListLoop />
      <LineHorizontal/>
      <Product2/>
      <Product7/>
      <LineHorizontal/>
      <Product4/>
      <LineHorizontal/>
      <Product5/>
      <Product6/>
      <Heading4/>
      <Product7/>
    </>
  )
}

export default Home