import React from 'react';

import accountIcon from '../assets/user.png'; 
import productIcon from '../assets/package.png'; 
import rocketIcon from '../assets/rocket.png'; 

const Steps = () => {
 
  const stepsData = [
    {
      id: '01',
      title: 'Create Account',
      description: 'Sign up for free in seconds. No credit card required to get started.',
      icon: accountIcon 
    },
    {
      id: '02',
      title: 'Choose Products',
      description: 'Browse our catalog and select the tools that fit your needs.',
      icon: productIcon 
    },
    {
      id: '03',
      title: 'Start Creating',
      description: 'Download and start using your premium tools immediately.',
      icon: rocketIcon 
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Get Started In 3 Steps
          </h2>
          <p className="text-gray-500 text-base md:text-lg">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {stepsData.map((step) => (
            <div 
              key={step.id} 
              className="bg-white rounded-3xl p-10 text-center relative shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col items-center"
            >
              
              <div className="absolute top-6 right-6 bg-violet-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                {step.id}
              </div>

            
              <div className="w-20 h-20 bg-violet-50 rounded-full flex items-center justify-center mb-6">
                <img 
                  src={step.icon} 
                  alt={step.title} 
                  className="w-10 h-10 object-contain" 
                />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.description}
              </p>

            </div>
          ))}
          
        </div>

      </div>
    </section>
  );
};

export default Steps;