import React from 'react';
import Card from './Card';
import Steps from './Steps';

const Product = ({productData,selectedCarts,setSelectedCarts}) => {
    return (
        <>
        <div className='grid grid-cols-1 md:grid-cols-3 space-y-6 gap-4 mt-4'>
          {productData.map((product)=> <Card key={product.id} selectedCarts={selectedCarts} setSelectedCarts={setSelectedCarts} product={product} />)}
       
        </div>
      
        </>
        
    );
};

export default Product;