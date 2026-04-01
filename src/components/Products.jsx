import React, { use, useState } from 'react';
import Product from './Product';
import Cart from './Cart';
import Steps from './Steps';

const Products = ({selectedCarts,setSelectedCarts,ProductPromise}) => {
     const [selectedType, setSelectedType] = useState("products");
     const productData= use(ProductPromise)
    
    return (
        <>
       
        <div className='flex flex-col justify-center items-center '>
            <div className='flex flex-col justify-center items-center mt-30'> 
            <h2 className='font-bold text-3xl'>Premium Digital Tools</h2>
            <p className='mt-2 items-center'>Choose from our curated collection of premium digital products designed 
                </p>
                <p>
                 to boost your productivity and creativity.</p>
                
        </div>
        <div className='flex justify-center items-center mt-4 '>
          <div className='flex gap-2'>
          <button
            onClick={() => setSelectedType("products")}
            className={`btn w-32 ${selectedType === "products" ? "bg-violet-600" : ""}  rounded-xl`}
          >
            Products
          </button>
          <button
            onClick={() => setSelectedType("carts")}
            className={`btn w-32 ${selectedType === "carts" ? "bg-violet-600" : ""}  rounded-xl`}
          >
           Cart({selectedCarts.length})
          </button>
          </div>
        </div>
        
           
{
            selectedType==="products"?<Product productData={productData} selectedCarts={selectedCarts} setSelectedCarts={setSelectedCarts}/>:<Cart selectedCarts={selectedCarts} setSelectedCarts={setSelectedCarts}/>
        }
           </div>
     
        
     
        </>
        
    );
};

export default Products;