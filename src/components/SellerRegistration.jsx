import { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaLock, FaStore, FaArrowLeft, FaPaperPlane } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../style/seller-registration.css";

function SellerRegistration() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    storeName: "",
    storeType: "individual",
    message: "",
    agreement: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const storeTypes = [
    { value: "individual", label: "Yakka tartibdagi tadbirkor" },
    { value: "company", label: "Yuridik shaxs" },
    { value: "electronics", label: "Elektronika" },
    { value: "farm", label: "Fermer xo'jaligi" },
    { value: "craftsman", label: "Hunarmand" },
    { value: "retail", label: "Chakana savdo" },
    { value: "wholesale", label: "Ulgurji savdo" }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
    
    // Clear error
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "To'liq ism-sharifingizni kiriting";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Elektron pochta manzilingizni kiriting";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Elektron pochta manzili noto'g'ri";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Telefon raqamingizni kiriting";
    } else if (!/^\+998\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Raqam +998XXXXXXXXX formatida bo'lishi kerak";
    }

    if (!formData.password) {
      newErrors.password = "Parolni kiriting";
    } else if (formData.password.length < 6) {
      newErrors.password = "Parol kamida 6 ta belgidan iborat bo'lishi kerak";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Parollar mos kelmadi";
    }

    if (!formData.storeName.trim()) {
      newErrors.storeName = "Do'kon nomini kiriting";
    }

    if (!formData.agreement) {
      newErrors.agreement = "Shartlar bilan rozilik bildirishingiz kerak";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    setResponseMessage("");

    // Backendga yuboriladigan ma'lumot
    const sellerData = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      storeName: formData.storeName,
      storeType: formData.storeType,
      message: formData.message
    };

    console.log("📤 Backendga yuborilmoqda:", sellerData);

    try {
      const response = await fetch("http://localhost:5000/api/sellers/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sellerData)
      });

      const result = await response.json();
      
      console.log("📥 Backenddan javob:", result);

      if (response.ok && result.success) {
        setIsSuccess(true);
        setResponseMessage(result.message);
        
        // Formani tozalash
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
          storeName: "",
          storeType: "individual",
          message: "",
          agreement: false
        });
      } else {
        setIsSuccess(false);
        setResponseMessage(result.message || "Xatolik yuz berdi");
      }
    } catch (error) {
      console.error("Fetch xatosi:", error.message);
      setIsSuccess(false);
      setResponseMessage("Server bilan bog'lanishda xatolik");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="seller-registration-page">
      <div className="registration-container">
        <div className="registration-header">
          <Link to="/" className="back-link">
            <FaArrowLeft /> Bosh sahifa
          </Link>
          <h1><FaStore /> Sotuvchi bo'lish</h1>
          <p className="subtitle">Platformamizda mahsulotingizni sotishni boshlang</p>
        </div>

        <div className="registration-content">
          {responseMessage && (
            <div className={`response-message ${isSuccess ? 'success' : 'error'}`}>
              {responseMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="registration-form">
            {/* Form fields... (oldingi kod bilan bir xil) */}
            
            <div className="form-section">
              <h3><FaUser /> Shaxsiy ma'lumotlar</h3>
              
              <div className="form-group">
                <label htmlFor="fullName">To'liq ism-sharif *</label>
                <div className="input-with-icon">
                  <FaUser className="input-icon" />
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Ali Karimov"
                    className={errors.fullName ? "error" : ""}
                  />
                </div>
                {errors.fullName && <div className="error-message">{errors.fullName}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Elektron pochta *</label>
                <div className="input-with-icon">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ali@example.com"
                    className={errors.email ? "error" : ""}
                  />
                </div>
                {errors.email && <div className="error-message">{errors.email}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Telefon raqam *</label>
                <div className="input-with-icon">
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+998 90 123 45 67"
                    className={errors.phone ? "error" : ""}
                  />
                </div>
                {errors.phone && <div className="error-message">{errors.phone}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="password">Parol *</label>
                <div className="input-with-icon">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Kamida 6 ta belgi"
                    className={errors.password ? "error" : ""}
                  />
                </div>
                {errors.password && <div className="error-message">{errors.password}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Parolni takrorlang *</label>
                <div className="input-with-icon">
                  <FaLock className="input-icon" />
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Parolni takrorlang"
                    className={errors.confirmPassword ? "error" : ""}
                  />
                </div>
                {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Qo'shimcha ma'lumot (ixtiyoriy)</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Qanday mahsulot sotmoqchisiz? Tajribangiz haqida ma'lumot bering..."
                  rows="4"
                  className="message-textarea"
                />
              </div>
            </div>

            <div className="form-section">
              <h3><FaStore /> Do'kon ma'lumotlari</h3>
              
              <div className="form-group">
                <label htmlFor="storeName">Do'kon nomi *</label>
                <div className="input-with-icon">
                  <FaStore className="input-icon" />
                  <input
                    type="text"
                    id="storeName"
                    name="storeName"
                    value={formData.storeName}
                    onChange={handleChange}
                    placeholder="Ali Market"
                    className={errors.storeName ? "error" : ""}
                  />
                </div>
                {errors.storeName && <div className="error-message">{errors.storeName}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="storeType">Tadbirkorlik shakli *</label>
                <select
                  id="storeType"
                  name="storeType"
                  value={formData.storeType}
                  onChange={handleChange}
                  className="store-type-select"
                >
                  {storeTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group agreement">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="agreement"
                    checked={formData.agreement}
                    onChange={handleChange}
                    className={errors.agreement ? "error" : ""}
                  />
                  <span>Men <a href="#">foydalanish shartlari</a> va <a href="#">maxfiylik siyosati</a> bilan tanishdim va roziman</span>
                </label>
                {errors.agreement && <div className="error-message">{errors.agreement}</div>}
              </div>
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={isSubmitting}
            >
              <FaPaperPlane /> {isSubmitting ? "Jo'natilmoqda..." : "Ro'yxatdan o'tish"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SellerRegistration;