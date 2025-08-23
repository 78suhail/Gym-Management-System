import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {Link} from "react-router-dom"
import "swiper/css";
import "swiper/css/pagination";
import ServicesSection from "./ServicesSection";
import ServicesSection2 from "./ServicesSection2";
import WorkoutSection from "./WorkoutSection";
import Carousel from "./Carousel";
import ContactPage from "./ContactPage";
import Banner from "./Banner";

const HomePage = () => {
  return (
    <div className="w-full pt-16 font-sans">
      {/* Hero Section */}
      <div className="relative hidden md:flex w-full min-h-[80vh] ">
        <Banner />
      </div>

      {/* Hero Section - Small screen Swiper */}
      <section className="block md:hidden w-full px-4 mt-4">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
        >
          <SwiperSlide>
            <div className="relative w-full h-[300px] sm:h-[400px] overflow-hidden rounded-md">
              <img
                src="/pic9.758f3848bef9d33d8cc4.png"
                alt="Slide 1"
                className="absolute inset-0 w-full h-full object-cover animate-zoom"
              />
              {/* Overlay Text and Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h1 className="text-xl sm:text-xl md:text-2xl font-bold text-gray-100">
                  BUILD YOUR BODY STRONG
                </h1>
                <p className="mt-3 text-xs sm:text-sm md:text-lg max-w-xl">
                  Ready to change your physique, but can't work out in the gym?
                </p>
                <Link to="/contact">
                <button className="mt-5 border-2 border-red-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm sm:text-base hover:bg-red-700 transition">
                  Join with us
                </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative w-full h-[300px] sm:h-[400px] overflow-hidden rounded-md">
              <img
                src="/pic9.758f3848bef9d33d8cc4.png"
                alt="Slide 2"
                className="absolute inset-0 w-full h-full object-cover animate-zoom"
              />
              {/* Overlay Text and Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h1 className="text-xl sm:text-xl md:text-2xl font-bold text-gray-100">
                  BUILD YOUR BODY STRONG
                </h1>
                <p className="mt-3 text-xs sm:text-sm md:text-lg max-w-xl">
                  Ready to change your physique, but can't work out in the gym?
                </p>
               <Link to="/contact">
                <button className="mt-5 border-2 border-red-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm sm:text-base hover:bg-red-700 transition">
                  Join with us
                </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative w-full h-[300px] sm:h-[400px] overflow-hidden rounded-md">
              <img
                src="/pic9.758f3848bef9d33d8cc4.png"
                alt="Slide 3"
                className="absolute inset-0 w-full h-full object-cover animate-zoom"
              />
              {/* Overlay Text and Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h1 className="text-xl sm:text-xl md:text-2xl font-bold text-gray-100">
                  BUILD YOUR BODY STRONG
                </h1>
                <p className="mt-3 text-xs sm:text-sm md:text-lg max-w-xl">
                  Ready to change your physique, but can't work out in the gym?
                </p>
               <Link to="/contact">
                <button className="mt-5 border-2 border-red-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full text-sm sm:text-base hover:bg-red-700 transition">
                  Join with us
                </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* Other Sections */}
      <ServicesSection />
      <ServicesSection2 />
      <WorkoutSection />
      <Carousel />
      <ContactPage />
    </div>
  );
};

export default HomePage;
