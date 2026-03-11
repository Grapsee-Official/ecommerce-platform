import React from 'react';
import CartItem from './CartItem';
import { COLORS, ANIMATIONS } from '../../constants/theme';

const CartDrawer = ({ cart, onClose, onRemove }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{
      position: "fixed", 
      inset: 0, 
      zIndex: 100,
      display: "flex", 
      justifyContent: "flex-end",
    }}>
      <div 
        onClick={onClose} 
        style={{ 
          flex: 1, 
          background: "rgba(0,0,0,0.4)", 
          backdropFilter: "blur(3px)",
          cursor: "pointer",
        }} 
      />
      
      <div style={{
        width: "380px", 
        background: "#faf7f3",
        display: "flex", 
        flexDirection: "column",
        boxShadow: "-20px 0 60px rgba(0,0,0,0.15)",
        animation: "slideIn 0.3s ease",
      }}>
        <style>{ANIMATIONS.slideIn}</style>
        
        <div style={{ 
          padding: "28px 28px 20px", 
          borderBottom: `1px solid ${COLORS.border}`, 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center" 
        }}>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: "1.4rem", 
            color: COLORS.primary 
          }}>
            Your Bag ({cart.length})
          </h2>
          <button 
            onClick={onClose} 
            style={{ 
              background: "none", 
              border: "none", 
              cursor: "pointer", 
              color: COLORS.text.light, 
              fontSize: "1.4rem", 
              lineHeight: 1,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => e.target.style.color = COLORS.primary}
            onMouseLeave={(e) => e.target.style.color = COLORS.text.light}
          >
            ×
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
          {cart.length === 0 ? (
            <p style={{ 
              color: COLORS.text.light, 
              fontFamily: "'Outfit', sans-serif", 
              fontSize: "0.9rem", 
              textAlign: "center", 
              marginTop: "60px" 
            }}>
              Your bag is empty
            </p>
          ) : (
            cart.map((item, index) => (
              <CartItem 
                key={`${item.id}-${index}`} 
                item={item} 
                onRemove={() => onRemove(index)} 
              />
            ))
          )}
        </div>

        <div style={{ padding: "20px 28px 28px", borderTop: `1px solid ${COLORS.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px" }}>
            <span style={{ 
              fontFamily: "'Outfit', sans-serif", 
              color: COLORS.text.muted, 
              fontSize: "0.9rem" 
            }}>
              Total
            </span>
            <span style={{ 
              fontFamily: "'Playfair Display', serif", 
              fontSize: "1.2rem", 
              fontWeight: 700, 
              color: COLORS.primary 
            }}>
              ${total}
            </span>
          </div>
          
          <button style={{
            width: "100%", 
            padding: "15px",
            background: COLORS.primary, 
            color: COLORS.secondary,
            border: "none", 
            borderRadius: "10px",
            fontFamily: "'Outfit', sans-serif", 
            fontWeight: 600,
            fontSize: "0.9rem", 
            letterSpacing: "0.06em", 
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => e.target.style.opacity = '0.9'}
          onMouseLeave={(e) => e.target.style.opacity = '1'}
          >
            Checkout → Stripe
          </button>
          
          <p style={{ 
            textAlign: "center", 
            fontSize: "0.7rem", 
            color: "#b0a090", 
            fontFamily: "'DM Mono', monospace", 
            marginTop: "10px" 
          }}>
            Secured by Stripe • SSL Encrypted
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;