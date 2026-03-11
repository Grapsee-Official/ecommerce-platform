import React, { useState } from 'react';
import CartIcon from '../common/CartIcon';
import { COLORS } from '../../constants/theme';

const Header = ({ navLinks, activeNav, setActiveNav, cartCount, onCartClick }) => {
  const [search, setSearch] = useState('');

  return (
    <header style={{
      background: COLORS.background, 
      borderBottom: `1px solid ${COLORS.border}`,
      padding: "0 48px", 
      display: "flex", 
      alignItems: "center",
      height: "68px", 
      gap: "40px", 
      position: "sticky", 
      top: 0, 
      zIndex: 50,
      boxShadow: "0 2px 20px rgba(0,0,0,0.05)",
    }}>
      <h1 style={{ 
        fontFamily: "'Playfair Display', serif", 
        fontSize: "1.5rem", 
        color: COLORS.primary, 
        letterSpacing: "-0.02em", 
        flexShrink: 0 
      }}>
        MAISON <span style={{ color: COLORS.secondary }}>·</span> CO
      </h1>
      
      <nav style={{ display: "flex", gap: "28px", flex: 1 }}>
        {navLinks.map(l => (
          <button 
            key={l} 
            onClick={() => setActiveNav(l)} 
            style={{
              background: "none", 
              border: "none", 
              cursor: "pointer",
              fontSize: "0.82rem", 
              fontWeight: activeNav === l ? 600 : 400,
              color: activeNav === l ? COLORS.primary : COLORS.text.secondary,
              fontFamily: "'Outfit', sans-serif", 
              letterSpacing: "0.04em",
              borderBottom: activeNav === l ? `2px solid ${COLORS.secondary}` : "2px solid transparent",
              paddingBottom: "2px", 
              transition: "color 0.2s",
            }}
          >
            {l}
          </button>
        ))}
      </nav>

      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        background: "#f0ebe3", 
        borderRadius: "8px", 
        padding: "8px 14px", 
        gap: "8px" 
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={COLORS.text.light} strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search..."
          style={{ 
            background: "none", 
            border: "none", 
            outline: "none", 
            fontSize: "0.82rem", 
            color: COLORS.primary, 
            width: "140px", 
            fontFamily: "'Outfit', sans-serif" 
          }}
        />
      </div>

      <div style={{ display: "flex", gap: "18px", alignItems: "center", color: COLORS.text.muted }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ cursor: "pointer" }}>
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
        <CartIcon count={cartCount} onClick={onCartClick} />
      </div>
    </header>
  );
};

export default Header;
