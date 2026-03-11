import React, { useEffect } from 'react';
import TopBar from './components/layout/TopBar';
import Header from './components/layout/Header';
import Hero from './sections/Hero';
import FeaturesStrip from './sections/FeaturesStrip';
import Footer from './sections/Footer';
import ProductGrid from './components/product/ProductGrid';
import ProductFilters from './components/product/ProductFilters';
import CartDrawer from './components/cart/CartDrawer';
import About from './sections/About';
import NewArrivals from './sections/NewArrivals';
import Women from './sections/Women';
import Men from './sections/Men';
import { useCart } from './hooks/useCart';
import { useSearch } from './hooks/useSearch';
import { products, navLinks } from './data/products';
import { FONTS, COLORS } from './constants/theme';
import './global.css';

function App() {
  const {
    cart,
    isCartOpen,
    cartCount,
    addToCart,
    removeFromCart,
    openCart,
    closeCart,
  } = useCart();

  const {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    filteredItems,
  } = useSearch(products, ['name', 'category']);

  const [activeNav, setActiveNav] = React.useState("Home");

  useEffect(() => {
    document.title = 'MAISON · CO - Luxury E-Commerce';
  }, []);

  return (
    <>
      <style>{FONTS}</style>
      
      <div style={{ 
        minHeight: "100vh", 
        background: COLORS.background, 
        fontFamily: "'Outfit', sans-serif" 
      }}>
        <TopBar />
        
        <Header 
          navLinks={navLinks}
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          cartCount={cartCount}
          onCartClick={openCart}
          onSearchChange={setSearchQuery}
          searchValue={searchQuery}
        />
        
        {activeNav === "Home" && (
          <>
            <Hero />
            <main style={{ padding: "60px 48px" }}>
              <ProductFilters 
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                totalItems={filteredItems.length}
                searchQuery={searchQuery}
              />
              
              <ProductGrid 
                products={filteredItems}
                onAddToCart={addToCart}
                cart={cart}
              />
            </main>
          </>
        )}
        
        {activeNav === "About" && <About />}
        {activeNav === "New" && <NewArrivals />}
        {activeNav === "Women" && <Women />}
        {activeNav === "Men" && <Men />}
        
        <FeaturesStrip />
        <Footer />
      </div>

      {isCartOpen && (
        <CartDrawer 
          cart={cart} 
          onClose={closeCart} 
          onRemove={removeFromCart} 
        />
      )}
    </>
  );
}

export default App;
