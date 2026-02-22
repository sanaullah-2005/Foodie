import React, { useState } from 'react';
import './index.css';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RestaurantList from './components/RestaurantList';
import HowItWorks from './components/HowItWorks';
import MenuModal from './components/MenuModal';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';
import { restaurants } from './data/restaurants';

function App() {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Add item to cart
  const handleAddToCart = (item) => {
    setCart(prev => {
      const key = `${item.id}-${item.restaurantId}`;
      const existing = prev.find(i => `${i.id}-${i.restaurantId}` === key);
      if (existing) {
        return prev.map(i => `${i.id}-${i.restaurantId}` === key ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  // Update qty
  const handleUpdateQty = (item, newQty) => {
    if (newQty < 1) {
      handleRemove(item);
      return;
    }
    setCart(prev =>
      prev.map(i => `${i.id}-${i.restaurantId}` === `${item.id}-${item.restaurantId}`
        ? { ...i, qty: newQty } : i)
    );
  };

  // Remove from cart
  const handleRemove = (item) => {
    setCart(prev => prev.filter(i => `${i.id}-${i.restaurantId}` !== `${item.id}-${item.restaurantId}`));
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="app">
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      <Hero onSearch={(q) => {
        setSearchQuery(q);
        document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth' });
      }} />

      <RestaurantList
        restaurants={restaurants}
        onSelectRestaurant={setSelectedRestaurant}
        searchQuery={searchQuery}
      />

      <HowItWorks />

      {/* Promo Banner */}
      <section className="promo-banner">
        <div className="container promo-content">
          <div className="promo-text">
            <h2>🎉 Your First Order is Special!</h2>
            <p>Get 20% off on your first delivery. Use code <strong>FOODIEX20</strong></p>
          </div>
          <a href="#restaurants" className="btn-primary promo-btn">Order Now & Save</a>
        </div>
      </section>

      <Footer />

      {/* Modals */}
      {selectedRestaurant && (
        <MenuModal
          restaurant={selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
          onAddToCart={(item) => {
            handleAddToCart(item);
          }}
        />
      )}

      {cartOpen && (
        <CartSidebar
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
        />
      )}
    </div>
  );
}

export default App;
