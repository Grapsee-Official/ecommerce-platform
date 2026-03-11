import React from 'react';

const Stars = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  
  return (
    <div style={{ display: "flex", gap: "2px", alignItems: "center" }}>
      {[...Array(5)].map((_, i) => (
        <svg 
          key={i} 
          width="11" 
          height="11" 
          viewBox="0 0 24 24" 
          fill={i < full ? "#f59e0b" : i === full && half ? "url(#half)" : "none"} 
          stroke="#f59e0b" 
          strokeWidth="1.5"
        >
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
};

export default Stars;