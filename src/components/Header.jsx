// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = ({ toggleCart }) => {
  const { cart } = useCart();
  
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="logo">
        🍽️ FoodieZone
      </div>

      <div className="nav-links">
        {/* Login/Signup Links */}
        <Link to="/login" className="nav-button">Login</Link>
        <Link to="/signup" className="nav-button">Signup</Link>

        {/* Cart Icon with Badge */}
        <button className="cart-button" onClick={toggleCart}>
          🛒
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
};

export default Header;