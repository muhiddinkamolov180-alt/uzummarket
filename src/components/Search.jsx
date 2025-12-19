import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import "../style/home.css";

function Search() {
  const [searchResults, setSearchResults] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const query = searchParams.get('q');

    console.log("Search query:", query);

    if (query && query.trim() !== '') {
      setLoading(true);
      
      // Test ma'lumotlarini O'CHIRIB TASHLAYMIZ, faqat API dan foydalanamiz
      fetch(`http://localhost:5000/api/search?q=${encodeURIComponent(query.trim())}`)
        .then((res) => {
          if (!res.ok) {
            throw new Error(`Server error: ${res.status}`);
          }
          return res.json();
        })
        .then((data) => {
          console.log("API natijasi:", data);
          setSearchResults(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch((err) => {
          console.log("Xato:", err);
          setSearchResults([]);
          setLoading(false);
        });
    } else {
      setSearchResults([]);
      setLoading(false);
    }

    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, [location.search]);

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
    
    // Savatga qo'shildi xabari
    alert(`${product.title} savatga qo'shildi!`);
  };

  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('q');

  return (
    <div className="container">
      <div className="search-header">
        <h2>Qidiruv natijalari: "{query}"</h2>
        <p>{searchResults.length} ta mahsulot topildi</p>
      </div>

      {loading && (
        <div className="loading">
          <p>Qidiruv natijalari yuklanmoqda...</p>
        </div>
      )}
      
      <div className="grid">
        {searchResults.map((product) => (
          <div key={product.id} className="card">
            <div className="card-image">
              <img 
                src={product.image || "https://via.placeholder.com/200"} // Agar image bo'lmasa placeholder
                alt={product.title}
                className="product-image"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/200"; // Rasm yuklanmasa
                }}
              />
              <button className="wishlist-btn">❤</button>
            </div>
            <div className="card-content">
              <h3 className="card-title">{product.title}</h3>
              <div className="price-section">
                <span className="current-price">
                  {typeof product.price === 'number' 
                    ? product.price.toLocaleString() 
                    : product.price} so'm
                </span>
              </div>
              <button 
                className="cart-btn"
                onClick={() => addToCart(product)}
              >
                <FaShoppingCart className="cart-icon" />
                Savatga
              </button>
            </div>
          </div>
        ))}
      </div>

      {!loading && searchResults.length === 0 && query && (
        <div className="no-results">
          <p>"{query}" so'rovi bo'yicha hech qanday mahsulot topilmadi</p>
        </div>
      )}

      {!query && (
        <div className="no-results">
          <p>Qidiruv so'zini kiriting</p>
        </div>
      )}
    </div>
  );
}

export default Search;