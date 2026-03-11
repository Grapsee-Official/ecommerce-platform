import React from 'react';
import { COLORS } from '../../constants/theme';

const CartIcon = ({ count, onClick }) => (
  <div style={{ position: "relative", cursor: "pointer" }} onClick={onClick}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
    {count > 0 && (
      <span style={{
        position: "absolute", top: "-7px", right: "-7px",
        background: COLORS.secondary, color: COLORS.primary,
        borderRadius: "50%", width: "17px", height: "17px",
        fontSize: "0.6rem", fontWeight: 700,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'DM Mono', monospace",
      }}>{count}</span>
    )}
  </div>
);

export default CartIcon;