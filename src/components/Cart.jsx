import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../style/cart.css";
import { FaTrash, FaPlus, FaMinus, FaArrowLeft, FaShoppingCart } from "react-icons/fa";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const totalPrice = cartItems.reduce((total, item) => 
    total + (parseFloat(item.price) * item.quantity), 0
  );

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <Link to="/" className="back-btn">
            <FaArrowLeft /> Ortga qaytish
          </Link>
          <h1>🛒 Mening Savatim</h1>
          <div className="cart-count">{totalItems} ta mahsulot</div>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <FaShoppingCart size={80} />
            </div>
            <h2>Savat bo'sh</h2>
            <p>Siz hali hech narsa qo'shmagansiz</p>
            <Link to="/" className="continue-shopping-btn">
              Xarid qilishni boshlash
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  
                  <div className="item-details">
                    <h3 className="item-name">{item.title}</h3>
                    <p className="item-price">{item.price} so'm</p>
                    
                    <div className="quantity-controls">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="quantity-btn"
                      >
                        <FaMinus />
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="quantity-btn"
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </div>

                  <div className="item-total">
                    {(parseFloat(item.price) * item.quantity).toLocaleString()} so'm
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-card">
                <h3>Buyurtma xulosasi</h3>
                <div className="summary-row">
                  <span>Mahsulotlar ({totalItems} ta):</span>
                  <span>{totalPrice.toLocaleString()} so'm</span>
                </div>
                <div className="summary-row">
                  <span>Yetkazib berish:</span>
                  <span>0 so'm</span>
                </div>
                <div className="summary-row total">
                  <span>Umumiy:</span>
                  <span>{totalPrice.toLocaleString()} so'm</span>
                </div>
                <button className="checkout-btn">
                  Buyurtma berish
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;