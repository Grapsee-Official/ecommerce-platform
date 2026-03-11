import React from 'react';
import { COLORS } from '../../constants/theme';

const ProductFilters = ({ activeFilter, onFilterChange, totalItems, searchQuery }) => {
  const filters = ["All", "New", "Sale", "Bestseller"];

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "36px" }}>
      <div>
        <p style={{ 
          fontFamily: "'DM Mono', monospace", 
          fontSize: "0.68rem", 
          color: COLORS.secondary, 
          letterSpacing: "0.15em", 
          textTransform: "uppercase", 
          marginBottom: "6px" 
        }}>
          {totalItems} items
        </p>
        <h2 style={{ 
          fontFamily: "'Playfair Display', serif", 
          fontSize: "1.8rem", 
          color: COLORS.primary, 
          fontWeight: 700 
        }}>
          {searchQuery ? `Results for "${searchQuery}"` : "Featured Collection"}
        </h2>
      </div>
      
      <div style={{ display: "flex", gap: "8px" }}>
        {filters.map(filter => (
          <button 
            key={filter} 
            onClick={() => onFilterChange(filter)}
            style={{
              padding: "7px 16px", 
              borderRadius: "20px",
              border: `1px solid ${COLORS.border}`,
              background: filter === activeFilter ? COLORS.primary : "transparent",
              color: filter === activeFilter ? COLORS.secondary : COLORS.text.muted,
              fontSize: "0.75rem", 
              fontFamily: "'Outfit', sans-serif",
              cursor: "pointer", 
              fontWeight: 500,
              transition: "all 0.2s ease",
            }}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductFilters;