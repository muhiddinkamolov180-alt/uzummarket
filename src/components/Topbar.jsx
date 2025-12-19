import { useState } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import "../style/topbar.css";

function Topbar() {
  const [lang, setLang] = useState("uz");
  const [region, setRegion] = useState("Namangan");
  const [open, setOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  const regions = [
    "Andijon", "Buxoro", "Farg‘ona", "Jizzax", "Namangan",
    "Navoiy", "Qashqadaryo", "Samarqand", "Sirdaryo",
    "Surxondaryo", "Toshkent", "Xorazm", "Toshkent shahri"
  ];

  const toggleLang = () => {
    setLang((prev) => (prev === "uz" ? "ru" : "uz"));
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          {/* REGION BOSILGANDA DROPDOWN CHIQADI */}
          <div className="region-wrapper">
            <span className="region" onClick={() => setOpen(!open)}>
              <IoLocationOutline /> {region}
            </span>

            {open && (
              <div className="dropdown region-dropdown">
                {regions.map((r, idx) => (
                  <div
                    key={idx}
                    className="dropdown-item"
                    onClick={() => {
                      setRegion(r);
                      setOpen(false);
                    }}
                  >
                    {r}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* TOPSHIRISH PUNKT — MODAL CHAQRADI */}
          <a href="#" onClick={() => setMapOpen(true)}>
            Topshirish punktlari
          </a>
        </div>

        <div className="topbar-right">
          <Link to="/seller-registration">Sotuvchi bo‘lish</Link>
          <a href="#">Topshirish punktini ochish</a>
          <a href="#">Savol-javob</a>
          <a href="#">Buyurtmalarim</a>

          <span onClick={toggleLang} className="lang-switch">
            🌐 {lang === "uz" ? "O‘zbekcha" : "Русский"}
          </span>
        </div>
      </div>

      {/* XARITA MODALI */}
      {mapOpen && (
        <div className="map-modal">
          <div className="map-box">
            <h2>O‘zbekiston xaritasi</h2>

            <img
              src="https://sokin.moy.su/_ph/173/31824059.png"
              alt="Uzbekistan Map"
            />

            <button className="back-btn" onClick={() => setMapOpen(false)}>
              Orqaga
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Topbar;
