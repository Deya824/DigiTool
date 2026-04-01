import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({ selectedCarts, setSelectedCarts }) => {
  
 
 
const total = selectedCarts.reduce((sum, item) => sum + item.price, 0);
  const handleRemove = (id) => {
    setSelectedCarts(selectedCarts.filter(item => item.id !== id));
    toast.info("Removed from Cart!!");
  };
  const handleCheckout=()=>{
    setSelectedCarts([]);
    toast.success("Checkout Sucessful!!");
  }

  return (
    <div className="mt-8 mb-24 flex justify-center w-full px-4">
      

      {selectedCarts.length === 0 ? (
     
        <div className="w-full max-w-3xl bg-white p-6 md:p-8 rounded-2xl shadow-sm border-2 border-white flex flex-col min-h-[400px]">
          
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-left">Your Cart</h2>
          
         
          <div className="flex-grow flex items-center justify-center">
            <p className="text-gray-500 text-lg font-medium">Your cart is empty.</p>
          </div>
          
        </div>
      ) : (
        
        
        <div className="w-full max-w-3xl bg-white p-6 md:p-8 rounded-2xl shadow-sm border-2 border-white">
          
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-left">Your Cart</h2>
          
          
          <div className="flex flex-col gap-4">
            {selectedCarts.map((cart) => (
              <div key={cart.id} className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
               
                <div className="flex items-center gap-4">
                  <div 
                    className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-700 shrink-0"
                    dangerouslySetInnerHTML={{ __html: cart.icon }}
                  ></div>
                  <div className="text-left">
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">{cart.name}</h4>
                    <p className="text-sm text-gray-500">${cart.price}</p>
                  </div>
                </div>

                
                <button 
                  onClick={() => handleRemove(cart.id)}
                  className="text-red-500 text-sm font-medium hover:text-red-700 transition-colors"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          
          <div className="mt-8 pt-6 flex justify-between items-center border-t border-gray-100">
            <span className="text-gray-500 font-medium text-sm">Total:</span>
            <span className="text-2xl font-bold text-gray-900">
              ${total.toFixed(2)}
            </span>
          </div>

          {/* Checkout Button */}
          <button className="mt-6 w-full bg-[#8B5CF6] hover:bg-violet-600 text-white font-bold py-4 rounded-xl transition-colors duration-200" onClick={handleCheckout}>
            Proceed To Checkout
          </button>

        </div>
      )}
    </div>
  );
};

export default Cart;