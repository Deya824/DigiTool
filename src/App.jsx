

import React, { Suspense, useState } from 'react';
import './App.css'

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Banner from './components/Banner'
import Navbar from './components/Navbar'
import Products from './components/Products';
import Pricing from './components/Pricing';
import Steps from './components/Steps';

const fetchData=async()=>{
  const res=await fetch("/data.json");
  return res.json();
 }
   const ProductPromise=fetchData()
function App() {

    const [selectedCarts,setSelectedCarts]=useState([]);
  return (
   
    <div className='bg-gray-100'>
      <Navbar selectedCarts={selectedCarts} setSelectedCarts={setSelectedCarts}/>
     
      <Banner/>
      <Suspense fallback={"Loading..."}>
    <Products selectedCarts={selectedCarts} setSelectedCarts={setSelectedCarts} ProductPromise={ProductPromise}/>
    </Suspense>
     <Steps/>
  <Pricing/>
<ToastContainer position="top-right" autoClose={3000} theme="light" />
 

    </div>
  )
}

export default App
