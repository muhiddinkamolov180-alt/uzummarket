// src/components/Categories.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../style/categories.css";

const Categories = () => {
  const categories = [
    { id: 1, name: "Telefonlar", icon: "📱", path: "/catalog?category=phones" },
    { id: 2, name: "Noutbuklar", icon: "💻", path: "/catalog?category=laptops" },
    { id: 3, name: "Planshetlar", icon: "📟", path: "/catalog?category=tablets" },
    { id: 4, name: "Aksessuarlar", icon: "🎧", path: "/catalog?category=accessories" },
    { id: 5, name: "Televizorlar", icon: "📺", path: "/catalog?category=tv" },
    { id: 6, name: "Uy jihozlari", icon: "🏠", path: "/catalog?category=home" },
    { id: 7, name: "O'yinchoqlar", icon: "🎮", path: "/catalog?category=games" },
    { id: 8, name: "Kitoblar", icon: "📚", path: "/catalog?category=books" }
  ];

  return (
    <div className="categories">
      <div className="categories-container">
        {categories.map(category => (
          <Link 
            key={category.id} 
            to={category.path} 
            className="category-item"
          >
            <span className="category-icon">{category.icon}</span>
            <span className="category-name">{category.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;