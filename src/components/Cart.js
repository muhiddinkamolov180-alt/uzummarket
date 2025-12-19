import React, { useState, useEffect } from "react";
import "../style/cart.css"; 

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/getProducts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log("Xato:", err));
  }, []);

  return (
    <div className="container">
      <div className="grid">
        {posts.slice(0, 12).map((posts) => (
          <div key={posts.id} className="card">
            <div className="card-image">
              <img 
                src={posts.image}
                alt={posts.image}
                className="product-image"
              />
              <div className="discount-badge">-20%</div>
              <button className="wishlist-btn">❤</button>
            </div>
            <div className="card-content">
              <h3 className="card-title">{posts.title.substring(0, 40)}...</h3>
              <div className="price-section">
                <span className="current-price">{posts.price}</span>
              </div>
              <div className="rating">
                <span className="stars">★★★★★</span>
                <span className="rating-count">(245)</span>
              </div>
              <div className="delivery-badge">Tez yetkazib berish</div>
              <button className="cart-btn">Savatga</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;