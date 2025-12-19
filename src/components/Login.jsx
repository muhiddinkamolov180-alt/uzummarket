import React, { useState, useEffect } from "react";
import "../style/login.css";

const API_BASE = "http://localhost:5000";

export default function Login({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    gender: ""
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsLogin(true);
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        password: "",
        gender: ""
      });
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'radio' ? value : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = isLogin ? `${API_BASE}/user/login` : `${API_BASE}/user/register`;
      
      const requestData = isLogin 
        ? {
            email: formData.email,
            password: formData.password
          }
        : formData;

      console.log("Yuborilayotgan ma'lumot:", requestData);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      const result = await response.json();
      console.log("Server javobi:", result);
      
      if (response.ok) {
        alert(isLogin ? "Kirish muvaffaqiyatli! 🎉" : "Ro'yxatdan o'tish muvaffaqiyatli! 🎉");
        
        // ✅ TOKEN VA USER MA'LUMOTLARINI SAQLASH
        if (result.token) {
          localStorage.setItem('token', result.token);
          localStorage.setItem('user', JSON.stringify(result.user));
          
          // Foydalanuvchi login qilganda yangilash
          window.dispatchEvent(new Event('userLoggedIn'));
        }
        
        onClose();
      } else {
        alert(result.error || "Xatolik yuz berdi");
      }
    } catch (error) {
      console.error("Xatolik:", error);
      alert("Serverga ulanib bo'lmadi. Server ishlamoqdamimi tekshiring.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="login-modal">
      <div className="login-box">
        <h2>{isLogin ? "Sign In" : "Sign Up"}</h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                type="text"
                name="fullName"
                placeholder="Full name"
                className="login-input"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Telefon raqami"
                className="login-input"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="login-input"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="login-input"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="6"
          />

          {!isLogin && (
            <div className="gender-select">
              <label>
                <input 
                  type="radio" 
                  name="gender" 
                  value="male" 
                  checked={formData.gender === "male"}
                  onChange={handleChange}
                  required
                />
                Erkak
              </label>
              <label>
                <input 
                  type="radio" 
                  name="gender" 
                  value="female" 
                  checked={formData.gender === "female"}
                  onChange={handleChange}
                  required
                />
                Ayol
              </label>
            </div>
          )}

          <button 
            type="submit" 
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Loading..." : (isLogin ? "Sign In" : "Sign Up")}
          </button>
        </form>

        <p className="switch">
          {isLogin ? (
            <>
              Akkauntingiz yo'qmi?
              <span onClick={() => setIsLogin(false)}> Ro'yxatdan o'tish</span>
            </>
          ) : (
            <>
              Akkauntingiz bormi?
              <span onClick={() => setIsLogin(true)}> Kirish</span>
            </>
          )}
        </p>

        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
      </div>
    </div>
  );
}