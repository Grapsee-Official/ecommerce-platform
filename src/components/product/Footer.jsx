import React from 'react';
import { COLORS } from '../constants/theme';

const Footer = () => {
  const links = ["Privacy", "Terms", "Contact"];

  return (
    <footer style={{ 
      background: "#120d05", 
      padding: "28px 48px", 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center", 
      flexWrap: "wrap", 
      gap: "12px" 
    }}>
      <p style={{ 
        fontFamily: "'Playfair Display', serif", 
        fontSize: "1.1rem", 
        color: COLORS.secondary 
      }}>
        MAISON <span style={{ color: COLORS.text.muted }}>·</span> CO
      </p>
      
      <p style={{ 
        fontFamily: "'DM Mono', monospace", 
        fontSize: "0.65rem", 
        color: "#4a3c2c", 
        letterSpacing: "0.08em" 
      }}>
        © 2024 · Built with React, Node.js & MongoDB
      </p>
      
      <div style={{ display: "flex", gap: "20px" }}>
        {links.map(link => (
          <a 
            key={link} 
            href="#" 
            style={{ 
              fontFamily: "'Outfit', sans-serif", 
              fontSize: "0.75rem", 
              color: COLORS.text.muted, 
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => e.target.style.color = COLORS.secondary}
            onMouseLeave={(e) => e.target.style.color = COLORS.text.muted}
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;