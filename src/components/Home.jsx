import React, { useState, useEffect } from "react";
import "../style/home.css";
import { FaShoppingCart } from "react-icons/fa";

function Home() {
  const [posts, setPosts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/getProducts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log("Xato:", err));

    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;
    
    if (existingItem) {
      newCart = cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }
    
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  return (
    <div className="container">
      <div className="grid">
        {posts.slice(0, 12).map((post) => (
          <div key={post.id} className="card">
            <div className="card-image">
              <img 
                src={post.image}
                alt={post.title}
                className="product-image"
              />
              <div className="discount-badge">-20%</div>
              <button className="wishlist-btn">❤</button>
            </div>
            <div className="card-content">
              <h3 className="card-title">{post.title.substring(0, 40)}...</h3>
              <div className="price-section">
                <span className="current-price">{post.price} so'm</span>
              </div>
              <div className="rating">
                <span className="stars">★★★★★</span>
                <span className="rating-count">(245)</span>
              </div>
              <div className="delivery-badge">Tez yetkazib berish</div>
              <button 
                className="cart-btn"
                onClick={() => addToCart(post)}
              >
                <FaShoppingCart className="cart-icon" />
                Savatga
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;