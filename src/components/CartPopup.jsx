// src/components/CartPopup.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartPopup.css';

const CartPopup = ({ onClose }) => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  // Calculate total price
  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace('₹', ''));
      return total + price * item.quantity;
    }, 0);
  };

  // Handle Checkout - navigate to checkout page
  const handleCheckout = () => {
    onClose(); // Close the cart popup
    navigate('/checkout'); // Navigate to checkout page
  };

  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>
      <div className="cart-popup">
        <h3>Your Cart</h3>
        {cart.length === 0 ? (
          <p style={{ padding: '40px 24px', textAlign: 'center', color: '#999' }}>
            No items in cart yet
          </p>
        ) : (
          <>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img 
                      src={item.image} 
                      alt={item.name}
                      style={{ 
                        width: '50px', 
                        height: '50px', 
                        objectFit: 'cover', 
                        borderRadius: '8px',
                        border: '2px solid #e6ffe6'
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', marginBottom: '4px', fontSize: '15px' }}>{item.name}</div>
                      <div style={{ fontSize: '13px', color: '#999' }}>Qty: {item.quantity}</div>
                    </div>
                  </div>
                  <div style={{ fontWeight: '600', color: '#2e8b57', fontSize: '16px' }}>
                    ₹{parseInt(item.price.replace('₹', '')) * item.quantity}
                  </div>
                </li>
              ))}
            </ul>
            <p className="total">Total: ₹{getTotal()}</p>
            <div className="cart-buttons">
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
              <button className="close-btn" onClick={onClose}>
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartPopup;