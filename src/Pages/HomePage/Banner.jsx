import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Banner = () => {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="relative group overflow-hidden">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
        }}
        className="w-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative w-full overflow-hidden">
            <img
              src="/pic3.67fb82f34752f300f911.jpg"
              alt="Slide"
              className="w-full h-[350px] sm:h-[450px] md:h-[600px] lg:h-[800px] object-cover max-h-[750px] animate-zoom"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
              <h1 className="text-2xl md:text-4xl font-bold text-red-500">
                BUILD YOUR BODY STRONG
              </h1>
              <p className="mt-3 text-sm md:text-lg max-w-xl">
                Ready to change your physique, but can't work out in the gym?
              </p>
              <Link to="/contact" onClick={scrollToTop}>
                <button className="mt-5 border-2 border-red-600 text-white px-6 py-3 rounded-full hover:bg-red-700 transition">
                  Join with us
                </button>
              </Link>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative w-full overflow-hidden">
            <img
              src="/pic3.67fb82f34752f300f911.jpg"
              alt="Slide"
              className="w-full h-[350px] sm:h-[450px] md:h-[600px] lg:h-[800px] object-cover max-h-[750px] animate-zoom"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
              <h1 className="text-2xl md:text-4xl font-bold text-red-500">
                BUILD YOUR BODY STRONG
              </h1>
              <p className="mt-3 text-sm md:text-lg max-w-xl">
                Ready to change your physique, but can't work out in the gym?
              </p>
              <Link to="/contact" onClick={scrollToTop}>
                <button className="mt-5 border-2 border-red-600 text-white px-6 py-3 rounded-full hover:bg-red-700 transition">
                  Join with us
                </button>
              </Link>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* Custom Navigation */}
      <div
        className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 
        border-2 border-red-600 text-white w-10 h-10 flex items-center justify-center 
        rounded-full z-10 cursor-pointer opacity-0 group-hover:opacity-100 transition"
      >
        <FaArrowLeft size={18} />
      </div>

      <div
        className="custom-next absolute right-4 top-1/2 -translate-y-1/2 
        border-2 border-red-600 text-white w-10 h-10 flex items-center justify-center 
        rounded-full z-10 cursor-pointer opacity-0 group-hover:opacity-100 transition"
      >
        <FaArrowRight size={18} />
      </div>
    </div>
  );
};

export default Banner;
