import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../style/Catalog.css";
import { 
  FaFilter, 
  FaSearch, 
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaSpinner
} from "react-icons/fa";

const Catalog = () => {
  const [catalogItems, setCatalogItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    sortBy: "",
    minPrice: "",
    maxPrice: ""
  });
  const [showFilters, setShowFilters] = useState(false);
  
  const [filteredItems, setFilteredItems] = useState([]); // ✅ Yangi state

  const navigate = useNavigate();
  const location = useLocation();

  // URL dan search parametrlarini o'qish
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchQuery = urlParams.get('q');
    const categoryQuery = urlParams.get('category');
    
    if (searchQuery || categoryQuery) {
      setFilters(prev => ({
        ...prev,
        search: searchQuery || "",
        category: categoryQuery || ""
      }));
    }
  }, [location]);

  // Catalog ma'lumotlarini yuklash
  const fetchCatalogData = () => {
    setLoading(true);
    setError(null);
    
    fetch("http://localhost:5000/api/catalog")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP xato: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("API response:", data); // ✅ Response'ni ko'ramiz
        if (data.success) {
          const items = data.data || data;
          setCatalogItems(items);
          setFilteredItems(items); // ✅ Filtered items'ni ham o'rnatamiz
        } else {
          setCatalogItems(data || []);
          setFilteredItems(data || []);
        }
      })
      .catch((err) => {
        console.error("Xatolik:", err);
        setError("Ma'lumotlarni yuklashda xatolik yuz berdi");
        // Mock data ishlatamiz
        setCatalogItems(mockCatalogItems);
        setFilteredItems(mockCatalogItems);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCatalogData();
  }, []);

  // Filter funksiyasi - har bir filter o'zgarganda ishlaydi
  useEffect(() => {
    console.log("Filters changed:", filters); // ✅ Filter o'zgarishini ko'ramiz
    
    let result = [...catalogItems];
    
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter(item => 
        item.name?.toLowerCase().includes(searchTerm) || 
        item.description?.toLowerCase().includes(searchTerm) ||
        item.brand?.toLowerCase().includes(searchTerm) ||
        item.category?.toLowerCase().includes(searchTerm)
      );
      console.log("After search filter:", result.length);
    }
    
    // Category filter
    if (filters.category) {
      result = result.filter(item => item.category === filters.category);
      console.log("After category filter:", result.length);
    }
    
    // Price filters
    if (filters.minPrice) {
      result = result.filter(item => item.price >= parseFloat(filters.minPrice));
      console.log("After minPrice filter:", result.length);
    }
    
    if (filters.maxPrice) {
      result = result.filter(item => item.price <= parseFloat(filters.maxPrice));
      console.log("After maxPrice filter:", result.length);
    }
    
    // Sort qilish
    result = [...result].sort((a, b) => {
      switch (filters.sortBy) {
        case 'price_asc':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        case 'name_asc':
          return (a.name || "").localeCompare(b.name || "");
        case 'name_desc':
          return (b.name || "").localeCompare(a.name || "");
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        default:
          return 0;
      }
    });
    
    setFilteredItems(result);
  }, [filters, catalogItems]); // ✅ catalogItems dependency qo'shdik

  // Input event handler'larini to'g'rilaymiz
  const handleSearchChange = (e) => {
    console.log("Search input changed:", e.target.value); // ✅ Input o'zgarishini ko'ramiz
    setFilters(prev => ({
      ...prev,
      search: e.target.value
    }));
  };

  const handleCategoryChange = (e) => {
    console.log("Category changed:", e.target.value);
    setFilters(prev => ({
      ...prev,
      category: e.target.value
    }));
  };

  const handleSortChange = (e) => {
    console.log("Sort changed:", e.target.value);
    setFilters(prev => ({
      ...prev,
      sortBy: e.target.value
    }));
  };

  const handlePriceChange = (type, value) => {
    console.log("Price changed:", type, value);
    setFilters(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const resetFilters = () => {
    console.log("Resetting filters");
    setFilters({
      search: "",
      category: "",
      sortBy: "",
      minPrice: "",
      maxPrice: ""
    });
  };

  const addToCart = (item) => {
    console.log('Savatga qo\'shildi:', item);
    alert(`${item.name} savatga qo'shildi!`);
  };

  const addToWishlist = (item) => {
    console.log('Saralanganlarga qo\'shildi:', item);
    alert(`${item.name} saralanganlarga qo'shildi!`);
  };

  // Mock data
  const mockCatalogItems = [
    {
      id: 1,
      name: "iPhone 14 Pro",
      description: "Yangi avlod iPhone 14 Pro maksimal imkoniyatlar bilan",
      price: 999,
      category: "phones",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
      inStock: true,
      rating: 4.8,
      brand: "Apple",
      discount: 10
    },
    // ... boshqa mock data'lar
  ];

  if (loading) {
    return (
      <div className="catalog-loading">
        <FaSpinner className="spinner-icon" />
        <p>Mahsulotlar yuklanmoqda...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="catalog-error">
        <h3>Xatolik yuz berdi</h3>
        <p>{error}</p>
        <button onClick={fetchCatalogData}>Qayta urinish</button>
      </div>
    );
  }

  return (
    <div className="catalog">
      {/* Header */}
      <div className="catalog-header">
        <h1>Mahsulotlar Katalogi</h1>
        <div className="catalog-controls">
          <button 
            className={`filter-toggle ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter /> Filterlar
          </button>
          
          {/* Search Input - TO'G'RI VERSIYA */}
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Mahsulot qidirish..."
              value={filters.search}
              onChange={handleSearchChange}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  console.log("Enter pressed, searching:", filters.search);
                }
              }}
            />
          </div>

          <select 
            className="sort-select"
            value={filters.sortBy}
            onChange={handleSortChange}
          >
            <option value="">Saralash</option>
            <option value="price_asc">Narx ↑</option>
            <option value="price_desc">Narx ↓</option>
            <option value="name_asc">Nomi A-Z</option>
            <option value="name_desc">Nomi Z-A</option>
            <option value="rating">Reyting</option>
          </select>
        </div>
      </div>

      {/* Mobile Filters */}
      {showFilters && (
        <div className="mobile-filters">
          <div className="filter-group">
            <label>Kategoriya</label>
            <select 
              value={filters.category}
              onChange={handleCategoryChange}
            >
              <option value="">Barchasi</option>
              <option value="phones">Telefonlar</option>
              <option value="laptops">Noutbuklar</option>
              <option value="tablets">Planshetlar</option>
              <option value="accessories">Aksessuarlar</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Narx oralig'i</label>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => handlePriceChange('minPrice', e.target.value)}
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
              />
            </div>
          </div>

          <button className="reset-filters" onClick={resetFilters}>
            Filterlarni tozalash
          </button>
        </div>
      )}

      {/* Main Content */}
      <div className="catalog-content">
        {/* Desktop Sidebar */}
        <div className="sidebar-filters">
          <h3>Filterlar</h3>
          
          <div className="filter-group">
            <label>Kategoriya</label>
            <select 
              value={filters.category}
              onChange={handleCategoryChange}
            >
              <option value="">Barchasi</option>
              <option value="phones">Telefonlar</option>
              <option value="laptops">Noutbuklar</option>
              <option value="tablets">Planshetlar</option>
              <option value="accessories">Aksessuarlar</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Narx oralig'i</label>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min narx"
                value={filters.minPrice}
                onChange={(e) => handlePriceChange('minPrice', e.target.value)}
              />
              <input
                type="number"
                placeholder="Max narx"
                value={filters.maxPrice}
                onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
              />
            </div>
          </div>

          <button className="reset-filters" onClick={resetFilters}>
            Filterlarni tozalash
          </button>
        </div>

        {/* Products Grid */}
        <div className="products-section">
          <div className="products-info">
            <p>
              Topilgan mahsulotlar: {filteredItems.length} ta
              {filters.search && <span> - "{filters.search}" bo'yicha qidiruv</span>}
              {filters.category && <span> - {filters.category} kategoriyasi</span>}
            </p>
          </div>

          {filteredItems.length === 0 ? (
            <div className="empty-state">
              <FaSearch className="empty-icon" />
              <h3>Hech narsa topilmadi</h3>
              <p>
                {filters.search ? `"${filters.search}" bo'yicha mahsulot topilmadi` : 
                 "Boshqa filterlar orqali qayta urinib ko'ring"}
              </p>
              <button onClick={resetFilters}>Filterlarni tozalash</button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredItems.map(item => (
                <div key={item.id || item._id} className="product-card">
                  <div className="product-image">
                    <img 
                      src={item.image || item.mainImage || item.img || "https://via.placeholder.com/400"} 
                      alt={item.name} 
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/400";
                      }}
                    />
                    <div className="product-actions">
                      <button 
                        className="wishlist-btn"
                        onClick={() => addToWishlist(item)}
                        title="Saralanganlarga qo'shish"
                      >
                        <FaHeart />
                      </button>
                      <button 
                        className="cart-btn"
                        onClick={() => addToCart(item)}
                        title="Savatga qo'shish"
                      >
                        <FaShoppingCart />
                      </button>
                    </div>
                    {item.discount > 0 && (
                      <div className="discount-badge">-{item.discount}%</div>
                    )}
                    {!item.inStock && (
                      <div className="out-of-stock">Tugagan</div>
                    )}
                  </div>
                  
                  <div className="product-info">
                    <span className="product-category">
                      {item.category || 'Mahsulot'}
                    </span>
                    <h3 className="product-name">
                      {item.name || item.title || 'Nomsiz mahsulot'}
                    </h3>
                    <p className="product-description">
                      {item.description || 'Tavsif mavjud emas'}
                    </p>
                    
                    <div className="product-rating">
                      <FaStar className="star-icon" />
                      <span>{item.rating ? item.rating.toFixed(1) : '0.0'}</span>
                    </div>
                    
                    <div className="product-price">
                      {item.discount > 0 ? (
                        <>
                          <span className="current-price">
                            ${(item.price * (1 - item.discount / 100)).toFixed(2)}
                          </span>
                          <span className="old-price">${item.price?.toFixed(2)}</span>
                        </>
                      ) : (
                        <span className="current-price">${item.price?.toFixed(2)}</span>
                      )}
                    </div>
                    
                    <button 
                      className={`add-to-cart-btn ${!item.inStock ? 'disabled' : ''}`}
                      onClick={() => addToCart(item)}
                      disabled={!item.inStock}
                    >
                      {item.inStock ? "Savatga qo'shish" : "Tugagan"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalog;