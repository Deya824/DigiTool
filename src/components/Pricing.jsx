import React from 'react';

const Pricing = () => {
  
  const pricingPlans = [
    {
      name: 'Starter',
      description: 'Perfect for getting started',
      price: '0',
      features: [
        'Access to 10 free tools',
        'Basic templates',
        'Community support',
        '1 project per month'
      ],
      buttonText: 'Get Started Free',
      isPopular: false
    },
    {
      name: 'Pro',
      description: 'Best for professionals',
      price: '29',
      features: [
        'Access to all premium tools',
        'Unlimited templates',
        'Priority support',
        'Unlimited projects',
        'Cloud sync',
        'Advanced analytics'
      ],
      buttonText: 'Start Pro Trial',
      isPopular: true
    },
    {
      name: 'Enterprise',
      description: 'For teams and businesses',
      price: '99',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Custom integrations',
        'Dedicated support',
        'SLA guarantee',
        'Custom branding'
      ],
      buttonText: 'Contact Sales',
      isPopular: false
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-500 text-base md:text-lg">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mt-12">
          
          {pricingPlans.map((plan, index) => (
            <div 
              key={index} 
              
              className={`relative rounded-3xl p-8 shadow-sm flex flex-col h-full transition-transform duration-300 hover:shadow-lg ${
                plan.isPopular 
                  ? 'bg-violet-600 text-white md:-mt-4 md:pb-12 border-none' 
                  : 'bg-white text-gray-900 border border-gray-100'
              }`}
            >
              
            
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wide uppercase shadow-sm">
                  Most Popular
                </div>
              )}

              {/* Plan Title & Description */}
              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-2 ${plan.isPopular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.isPopular ? 'text-violet-200' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8 flex items-baseline">
                <span className={`text-5xl font-extrabold ${plan.isPopular ? 'text-white' : 'text-gray-900'}`}>
                  ${plan.price}
                </span>
                <span className={`text-sm font-medium ml-1 ${plan.isPopular ? 'text-violet-200' : 'text-gray-500'}`}>
                  /Month
                </span>
              </div>

              {/* Features List */}
              <div className="flex flex-col gap-4 flex-grow mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <svg 
                      className={`w-5 h-5 shrink-0 mt-0.5 ${plan.isPopular ? 'text-white' : 'text-green-500'}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor" 
                      strokeWidth="2.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={`text-sm ${plan.isPopular ? 'text-white' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <button 
                className={`w-full py-3.5 rounded-full font-bold transition-colors duration-200 mt-auto ${
                  plan.isPopular 
                    ? 'bg-white text-violet-600 hover:bg-gray-50' 
                    : 'bg-violet-600 text-white hover:bg-violet-700'
                }`}
              >
                {plan.buttonText}
              </button>

            </div>
          ))}
          
        </div>

      </div>
    </section>
  );
};

export default Pricing;