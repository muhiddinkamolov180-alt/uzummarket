import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar.jsx";
import Navbar from "./components/Navbar.jsx";
import Categories from "./components/Categories.jsx";
import Login from "./components/Login.jsx";
import AdvancedSwiper from "./components/Swiper.jsx";
import Cart from "./components/Cart.jsx";
import Home from "./components/Home.jsx";
import Search from "./components/Search.jsx";
import Catalog from "./components/Catalog.jsx";
import SellerRegistration from "./components/SellerRegistration.jsx"; // ✅ Yangi import

function App() {
  return (
    <Router>
      <div className="App">
        <Topbar />
        <Navbar />
        <Categories />
        
        <Routes>
          <Route path="/" element={
            <>
              <AdvancedSwiper />
              <Home />
            </>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/search" element={<Search />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/seller-registration" element={<SellerRegistration />} /> {/* ✅ Yangi route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;