import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import 'swiper/css/thumbs';
import '../style/swiper.css'; // Alohida CSS fayl

const AdvancedSwiper = () => {
  // Turli xil rasmlar
  const images = [
    'https://images.uzum.uz/d18fmsq7s4fup34aaj40/main_page_banner.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXiUttQO28xmf6txkZiDK0tsweR3j2_HLJHw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO4rzLn04wrY4rreDHoiYx0kSKBbDiHrAKdg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5B_AhcKXZPXqcehZvtfvSB1kM4HVKk_KLs_WJO84WKvOdDhNIDG9SFwlPT19jNO9OvSY&usqp=CAU',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTIV3bWffCh7fy42-yPt7puqQ9QOZBMvPOnpQnaWA61qRnldPh5Hr27AphN5-UQzcNog&usqp=CAU',
    'https://i.ytimg.com/vi/VUtvdqo8rYM/hqdefault.jpg',
    'https://i.ytimg.com/vi/LErJlhK3f2s/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBUgHybWAVCesAxAXQbyMZh6TFKtw',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCZxUNYgHxKFEibM9cUUaYI7WE1PpCSMDDaQ&s'
  ];


  const [slides, setSlides] = useState([])


  useEffect(() => {
    fetch("http://localhost:5000/router/getswipper")
      .then((res) => res.json())
      .then((data) => setSlides(data))
      .catch((err) => console.error("xatolik", err));

  }, [])
  return (
    <div className="swiper-container">
      {/* ASOSIY KATTA SWIPER */}
      <div className="main-swiper-wrapper">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, Thumbs]}
          navigation={{
            nextEl: '.custom-next-btn',
            prevEl: '.custom-prev-btn'
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false
          }}
          loop={true}
          speed={600}
          spaceBetween={20}
          centeredSlides={true}
          slidesPerView={1}
          className="main-swiper"
        >
          {slides.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="main-slide">
                <img
                  src={image.img} // ✅ shu yer to‘g‘ri
                  alt={`Slide ${index + 1}`}
                  className="main-image"
                />
                <div className="slide-overlay">
                  <span className="slide-number">{index + 1} / {slides.length}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}

        </Swiper>

        {/* CUSTOM NAVIGATION TUGMALARI */}
        <button className="custom-prev-btn nav-btn">
          ‹
        </button>

        <button className="custom-next-btn nav-btn">
          ›
        </button>
      </div>
    </div>
  );
};

export default AdvancedSwiper;