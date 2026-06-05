import React from 'react';

export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <img 
        src="/logo.png" 
        alt="Ready2Reel" 
        className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-102"
        onError={(e) => {
          e.target.style.display = 'none';
        }}
      />
    </div>
  );
}
