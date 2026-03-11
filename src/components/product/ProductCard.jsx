import React, { useState } from 'react';
import Stars from '../common/Stars';
import { COLORS, TAG_COLORS } from '../../constants/theme';

const ProductCard = ({ product, onAdd, inCart }) => {
  const [hov, setHov] = useState(false);
  const tag = product.tag ? TAG_COLORS[product.tag] : null;

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "#fff",
        borderRadius: "12px",
        overflow: "hidden",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        transform: hov ? "translateY(-5px)" : "translateY(0)",
        boxShadow: hov ? "0 20px 50px rgba(0,0,0,0.12)" : "0 2px 12px rgba(0,0,0,0.06)",
        cursor: "default",
      }}
    >
      <div style={{ position: "relative", height: "260px", overflow: "hidden", background: "#f5f0eb" }}>
        <img
          src={product.img}
          alt={product.name}
          style={{
            width: "100%", 
            height: "100%", 
            objectFit: "cover",
            transition: "transform 0.5s ease",
            transform: hov ? "scale(1.07)" : "scale(1)",
          }}
        />
        
        {tag && (
          <span style={{
            position: "absolute", 
            top: "12px", 
            left: "12px",
            fontSize: "0.62rem", 
            fontWeight: 600, 
            letterSpacing: "0.08em",
            textTransform: "uppercase", 
            padding: "4px 9px", 
            borderRadius: "4px",
            background: tag.bg, 
            color: tag.color, 
            border: `1px solid ${tag.border}`,
            fontFamily: "'DM Mono', monospace",
            backdropFilter: "blur(6px)",
          }}>
            {product.tag}
          </span>
        )}

        <button
          onClick={() => onAdd(product)}
          style={{
            position: "absolute", 
            bottom: "12px", 
            left: "50%",
            transform: `translateX(-50%) translateY(${hov ? "0" : "12px"})`,
            opacity: hov ? 1 : 0,
            transition: "all 0.25s ease",
            background: inCart ? COLORS.primary : COLORS.secondary,
            color: inCart ? COLORS.secondary : COLORS.primary,
            border: "none", 
            borderRadius: "8px",
            padding: "9px 22px", 
            fontSize: "0.75rem", 
            fontWeight: 600,
            fontFamily: "'Outfit', sans-serif", 
            letterSpacing: "0.04em",
            cursor: "pointer", 
            whiteSpace: "nowrap",
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          }}
        >
          {inCart ? "✓ In Cart" : "Add to Cart"}
        </button>
      </div>

      <div style={{ padding: "16px 16px 18px" }}>
        <p style={{ 
          fontSize: "0.7rem", 
          color: COLORS.text.light, 
          fontFamily: "'DM Mono', monospace", 
          letterSpacing: "0.1em", 
          textTransform: "uppercase", 
          marginBottom: "4px" 
        }}>
          {product.category}
        </p>
        <h3 style={{ 
          fontSize: "0.95rem", 
          fontWeight: 600, 
          color: COLORS.primary, 
          fontFamily: "'Outfit', sans-serif", 
          marginBottom: "8px" 
        }}>
          {product.name}
        </h3>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ 
            fontSize: "1.05rem", 
            fontWeight: 700, 
            color: COLORS.primary, 
            fontFamily: "'Playfair Display', serif" 
          }}>
            ${product.price}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <Stars rating={product.rating} />
            <span style={{ 
              fontSize: "0.68rem", 
              color: COLORS.text.light, 
              fontFamily: "'DM Mono', monospace" 
            }}>
              ({product.reviews})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;