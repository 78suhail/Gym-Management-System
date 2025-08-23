import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules"; 
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const images = [
  "/pic8.f7ec6bc04ba71b19e642.png", 
  "/pic9.758f3848bef9d33d8cc4.png",
  "/pic10.7e50e0cf7298baebb241.png",
  "/pic8.f7ec6bc04ba71b19e642.png", 
  "/pic9.758f3848bef9d33d8cc4.png",
  "/pic10.7e50e0cf7298baebb241.png",
];

const Carousel = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto py-6 ">
      <Swiper
        modules={[Pagination, Autoplay, Navigation]}  
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={18}          
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className="rounded-sm overflow-hidden"
      >
        {images.map((src, index) => (
          <SwiperSlide key={index}>
            <img
              src={src}
              alt={`slide-${index}`}
              className="w-full h-[358px] md:h-[300px] lg:h-[250px] object-cover rounded-sm
                         transform transition-transform duration-300 
                         hover:scale-105 hover:rotate-3"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Carousel;
