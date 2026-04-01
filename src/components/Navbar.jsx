import React from 'react';

const Navbar = ({selectedCarts,setSelectedCarts}) => {
  return (
    <div className="navbar bg-base-100 shadow-sm  border-b border-gray-100">
      <div className="navbar container mx-auto px-4 max-w-7xl">
    
      <div className="navbar-start">
        <a className="text-2xl font-bold text-violet-600 cursor-pointer">
          DigiTools
        </a>
      </div>

      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2 text-gray-600 text-sm font-medium">
          <li><a>Products</a></li>
          <li><a>Features</a></li>
          <li><a>Pricing</a></li>
          <li><a>Testimonials</a></li>
          <li><a>FAQ</a></li>
        </ul>
      </div>

    
      <div className="navbar-end flex gap-5 items-center">
        
       
        <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle text-gray-600 hover:text-violet-600 transition-colors">
              <div className="indicator">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {/* Badge Number */}
                <span className="badge badge-sm indicator-item bg-red-500 text-white border-none">{selectedCarts?.length || 0}</span>
              </div>
            </div>

       </div>
        <button className="text-gray-800 text-sm font-medium hover:text-violet-600 transition-colors">
          Login
        </button>

       
        <button className="btn bg-violet-600 hover:bg-violet-700 text-white rounded-full px-6 min-h-0 h-10 border-none font-medium capitalize">
          Get Started
        </button>
        
      </div>
      </div>
    </div>
  );
};

export default Navbar;