import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import "../style/navbar.css";
import { FaUser, FaHeart, FaShoppingCart, FaBars, FaSearch, FaSignOutAlt } from "react-icons/fa";
import Login from "./Login";

function Navbar() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const handleUserLogin = () => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    };

    window.addEventListener('userLoggedIn', handleUserLogin);
    
    return () => {
      window.removeEventListener('userLoggedIn', handleUserLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    alert("Chiqish muvaffaqiyatli!");
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (searchTerm.trim()) {
        navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
        setSearchTerm("");
      }
    }
  };

  // ✅ Catalog sahifasiga o'tish
  const handleCatalogClick = () => {
    navigate("/catalog");
  };

  return (
    <>
      <div className="navbar">
        <div className="navbar-left">
          <Link to="/" className="logo">
            <span className="logo-icon">🛍️</span>
            uzum market
          </Link>
          {/* ✅ Catalog tugmasi ishlaydigan qilindi */}
          <button className="catalog-btn" onClick={handleCatalogClick}>
            <FaBars className="catalog-icon" /> 
            <span>Katalog</span>
          </button>
        </div>

        <div className="search-box">
          <input 
            type="text" 
            placeholder="Mahsulotlar va turkumlar izlash" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleSearch}
          />
          <button className="search-btn" onClick={handleSearch}>
            <FaSearch className="search-icon" />
          </button>
        </div>

        <div className="navbar-right">
          {user ? (
            <>
              <div className="user-info">
                <div className="user-avatar">
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
                <span className="user-name">{user.fullName}</span>
              </div>
              
              <Link to="/wishlist" className="nav-link">
                <FaHeart className="nav-icon" />
                <span className="nav-text">Saralangan</span>
              </Link>

              <Link to="/cart" className="nav-link cart">
                <FaShoppingCart className="nav-icon" />
                <span className="nav-text">Savat</span>
                <span className="cart-count">0</span>
              </Link>

              <button className="logout-btn" onClick={handleLogout}>
                <FaSignOutAlt className="logout-icon" />
                <span>Chiqish</span>
              </button>
            </>
          ) : (
            <>
              <button 
                className="login-btn-nav" 
                onClick={() => setLoginOpen(true)}
              >
                <FaUser className="nav-icon" />
                <span>Kirish</span>
              </button>

              <Link to="/wishlist" className="nav-link">
                <FaHeart className="nav-icon" />
                <span className="nav-text">Saralangan</span>
              </Link>

              <Link to="/cart" className="nav-link cart">
                <FaShoppingCart className="nav-icon" />
                <span className="nav-text">Savat</span>
                <span className="cart-count">0</span>
              </Link>
            </>
          )}
        </div>
      </div>

      <Login isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}

export default Navbar;