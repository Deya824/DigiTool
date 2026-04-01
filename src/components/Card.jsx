import React, { useState } from 'react';
import { TiTick } from "react-icons/ti";
import { toast } from 'react-toastify';
const Card = ({product,selectedCarts,setSelectedCarts}) => {
    const [isAdded,setAdded]=useState(false);
    const handleClick=()=>{
        setSelectedCarts([...selectedCarts,product]);
     setAdded(true);
     toast.success("Added to Cart!!")
    }
     const notify = () => toast("Added to Cart!!");
    return (
       
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm flex flex-col h-full w-full max-w-sm hover:shadow-md transition-shadow duration-300">
      
    
      <div className="flex justify-between items-start">
        
        
        <div 
          className="w-12 h-12 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-700"
          dangerouslySetInnerHTML={{ __html: product.icon }}
        ></div>
        
        {/* Tag: "New" */}
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-violet-100 text-violet-700">
          {product.tag}
        </span>
      </div>

      {/* Title & Description */}
      <h3 className="text-xl font-bold text-gray-900 mt-6">
       {product.name}
      </h3>
      <p className="text-sm text-gray-500 mt-2 leading-relaxed">
       {product.description}
      </p>

      {/* Price ("one-time" mapped to "Lifetime") */}
      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-gray-900">{product.price}</span>
        <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
           {product.period}
        </span>
      </div>

      {/* Features List */}
     <div className="mt-8 flex flex-col gap-3.5 flex-grow">
        
        
        
            {product.features.map((feature)=>(
                    <div className="flex items-start gap-3">
                
                 <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm text-gray-600">{feature}</span>
          </div>
            ))}
        

        
      </div>

     
     <button 
        onClick={handleClick} 
        disabled={isAdded} 
        className={
          !isAdded 
            ? "mt-8 w-full flex items-center justify-center gap-2 bg-[#8B5CF6] hover:bg-violet-600 text-white font-semibold py-3.5 rounded-full transition-colors duration-200" 
            : "mt-8 w-full flex items-center justify-center gap-2 bg-[#1c9b35] text-white font-semibold py-3.5 rounded-full transition-colors duration-200 cursor-default"
        }
      >
        {isAdded ? (
          <>
            <TiTick className="text-2xl" /> 
            Added to Cart
          </>
        ) : (
          "Buy Now"
        )}
      </button>
      

    </div>
       
    );
};

export default Card;