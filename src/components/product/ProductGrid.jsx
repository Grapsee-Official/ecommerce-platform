import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onAddToCart, cart }) => {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
      gap: "24px",
    }}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAddToCart}
          inCart={cart.some(item => item.id === product.id)}
        />
      ))}
    </div>
  );
};

export default ProductGrid;