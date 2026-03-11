import React from 'react';
import { COLORS } from '../../constants/theme';

const TopBar = () => (
  <div style={{ 
    background: COLORS.primary, 
    color: COLORS.secondary, 
    textAlign: "center", 
    padding: "9px", 
    fontSize: "0.72rem", 
    letterSpacing: "0.12em", 
    fontFamily: "'DM Mono', monospace" 
  }}>
    FREE SHIPPING ON ORDERS OVER $150 · USE CODE WELCOME10 FOR 10% OFF
  </div>
);

export default TopBar;