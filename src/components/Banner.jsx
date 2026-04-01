import React from 'react';

import heroImage from '../assets/banner.png'; 
import playIcon from '../assets/Play.png';

const Banner = () => {
  return (
    <div className="w-full bg-white font-sans text-gray-900">
      
     
      <div className="container mx-auto max-w-7xl px-6 py-16 md:py-24 flex flex-col md:flex-row items-center">
        
        {/* Left Side: */}
        <div className="w-full md:w-1/2 md:pr-12 mb-12 md:mb-0">
          
          {/* New Feature Badge */}
          <div className="flex items-center gap-2.5 mb-6">
            <span className="p-1.5 bg-violet-100 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-violet-600">
                <path d="M11 3a1 1 0 10-2 0 1 1 0 002 0zM10 5a5 5 0 00-5 5h1a4 4 0 118 0h1a5 5 0 00-5-5zM10 13a3 3 0 10-6 0h1a2 2 0 114 0h1a3 3 0 006 0h1a3 3 0 00-6 0z" />
              </svg>
            </span>
            <span className="text-sm font-semibold text-violet-700">
              New: AI-Powered Tools Available
            </span>
          </div>
          
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-950 leading-[1.15] mb-6">
            Supercharge Your Digital Workflow
          </h1>
          
         
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            Access premium AI tools, design assets, templates, and productivity software—all in one place. Start creating faster today.
          </p>
          
        
          <p className="text-lg font-medium text-violet-600 hover:underline mb-8 block">
            Explore Products
          </p>
          
      
          <div className="flex flex-wrap gap-5">
            <button className="bg-violet-700 text-white px-8 py-3.5 rounded-full text-lg font-semibold hover:bg-violet-800 transition duration-150 border border-violet-700">
              Explore Products
            </button>
            <button className="flex items-center gap-2 border border-violet-700 text-violet-700 px-8 py-3.5 rounded-full text-lg font-semibold hover:bg-violet-50 transition duration-150">
              <img src={playIcon} alt="" srcset="" />
              Watch Demo
            </button>
          </div>
          
        </div>

        {/* Right Side*/}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src={heroImage}
            alt="Hand interacting with futuristic digital workflow interface"
            className="max-w-full h-auto rounded-3xl"
          />
        </div>
        
      </div>

    
      <div className="bg-[#8B5CF6] w-full text-white py-14">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-y-0 text-center relative">
          
         
          <div className="flex flex-col items-center">
            <span className="text-6xl font-extrabold mb-3">50K+</span>
            <span className="text-xl font-medium text-violet-100">
              Active Users
            </span>
          </div>

       
          <div className="flex flex-col items-center md:border-x-2 md:border-white/30 relative px-6">
            <span className="text-6xl font-extrabold mb-3">200+</span>
            <span className="text-xl font-medium text-violet-100">
              Premium Tools
            </span>
          </div>

        
          <div className="flex flex-col items-center">
            <span className="text-6xl font-extrabold mb-3">4.9</span>
            <span className="text-xl font-medium text-violet-100">Rating</span>
          </div>
          
        </div>
      </div>
      
    </div>
  );
};

export default Banner;