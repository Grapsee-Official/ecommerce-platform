import { useState } from 'react';

export const useCart = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart(prevCart => [...prevCart, product]);
  };

  const removeFromCart = (index) => {
    setCart(prevCart => prevCart.filter((_, idx) => idx !== index));
  };

  const toggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  const openCart = () => {
    setIsCartOpen(true);
  };

  const cartCount = cart.length;

  return {
    cart,
    isCartOpen,
    cartCount,
    addToCart,
    removeFromCart,
    toggleCart,
    closeCart,
    openCart,
  };
};