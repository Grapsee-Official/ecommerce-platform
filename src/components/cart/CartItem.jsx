import React from 'react';

const CartItem = ({ item, onRemove }) => (
  <div style={{ display: "flex", gap: "14px", marginBottom: "20px", alignItems: "center" }}>
    <img 
      src={item.img} 
      alt={item.name} 
      style={{ width: "64px", height: "64px", objectFit: "cover", borderRadius: "8px" }} 
    />
    <div style={{ flex: 1 }}>
      <p style={{ 
        fontFamily: "'Outfit', sans-serif", 
        fontWeight: 600, 
        fontSize: "0.88rem", 
        color: "#1a1208", 
        marginBottom: "3px" 
      }}>
        {item.name}
      </p>
      <p style={{ 
        fontFamily: "'Playfair Display', serif", 
        fontSize: "0.95rem", 
        color: "#c8a97e" 
      }}>
        ${item.price}
      </p>
    </div>
    <button 
      onClick={() => onRemove(item.id)} 
      style={{ 
        background: "none", 
        border: "none", 
        cursor: "pointer", 
        color: "#c0b0a0", 
        fontSize: "1.1rem",
        transition: "color 0.2s",
      }}
      onMouseEnter={(e) => e.target.style.color = '#ef4444'}
      onMouseLeave={(e) => e.target.style.color = '#c0b0a0'}
    >
      ×
    </button>
  </div>
);

export default CartItem;