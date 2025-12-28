import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-white py-8 border-t border-gray-100 flex flex-col items-center">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center mb-10">
        <div className="flex items-center gap-2 mb-4 sm:mb-0">
          <img 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3a818085-288f-4d40-9f22-725cd81bc34a-assignment-sass-vercel-app/assets/images/logo-BfNap0Pe-1.png" 
            alt="Recipe Logo" 
            className="w-8 h-8 object-contain"
          />
          <span className="text-2xl font-bold font-sans tracking-tight text-[#171717]">Recipe</span>
        </div>
        
        <div>
          <span className="text-[#1d4ed8] text-xl font-bold font-sans">Route</span>
        </div>
      </div>

      <div className="w-full border-t border-gray-100 mb-6"></div>

      <div className="text-center text-[#737373] text-[12px] font-normal leading-relaxed font-sans">
        © 2025 Nagy Osama™. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;