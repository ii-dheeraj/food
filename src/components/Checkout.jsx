// src/components/Checkout.jsx
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import './Checkout.css';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: ''
  });

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Calculate total price
  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace('₹', ''));
      return total + price * item.quantity;
    }, 0);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      alert('Please fill in all required fields');
      return;
    }
    // Form is valid, proceed to place order
    handlePlaceOrder();
  };

  const handlePlaceOrder = () => {
    setLoading(true);

    // Simulate order processing
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);

      // Clear cart and show success
      clearCart();

      // Auto close success popup after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
        navigate('/');
      }, 3000);
    }, 1500);
  };

  const handleBackToCart = () => {
    navigate('/');
  };

  if (cart.length === 0 && !showSuccess) {
    return (
      <div className="checkout-page">
        <Header />
        <div className="checkout-container">
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <button onClick={() => navigate('/')} className="back-to-menu-btn">
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <Header />
      <div className="checkout-container">
        <div className="checkout-content">
          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="order-items">
              {cart.map((item, index) => (
                <div key={index} className="order-item">
                  <div className="item-details" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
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
                    <div>
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                  </div>
                  <div className="item-price">₹{parseInt(item.price.replace('₹', '')) * item.quantity}</div>
                </div>
              ))}
            </div>
            <div className="order-total">
              <h3>Total: ₹{getTotal()}</h3>
            </div>
          </div>

          {/* Customer Details Form */}
          <div className="customer-form">
            <h2>Delivery Details</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email (optional)"
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Delivery Address *</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your complete delivery address"
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter city"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="pincode">Pincode</label>
                  <input
                    type="text"
                    id="pincode"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    placeholder="Enter pincode"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" onClick={handleBackToCart} className="back-btn">
                  Back to Cart
                </button>
                <button type="submit" className="place-order-btn" disabled={loading}>
                  {loading ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="success-modal-overlay">
          <div className="success-modal">
            <div className="success-icon">✅</div>
            <h2>Order Placed Successfully!</h2>
            <p>Your delicious food will be delivered soon.</p>
            <p className="order-id">Order ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
            <button onClick={() => navigate('/')} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
