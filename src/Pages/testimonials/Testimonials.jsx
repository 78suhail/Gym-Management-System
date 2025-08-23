import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "GINGER WILLIAMSON",
    role: "Primary Teacher",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face", // replace with your image
    text: "Faucibus tincidunt. Sed fringilla mauris sit amet nibh venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros.Donec sodales sagittis.",
  },
  {
    id: 2,
    name: "VIVIAN ESTRADA",
    role: "Web Developer",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    text: "Faucibus tincidunt. Sed fringilla mauris sit amet nibh venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros.Donec sodales sagittis.",
  },
  {
    id: 3,
    name: "BRENDA FRAZIER",
    role: "Web Designer",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    text: "Faucibus tincidunt. Sed fringilla mauris sit amet nibh venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros.Donec sodales sagittis.",
  },
  {
    id: 2,
    name: "VIVIAN ESTRADA",
    role: "Web Developer",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    text: "Faucibus tincidunt. Sed fringilla mauris sit amet nibh venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros.Donec sodales sagittis.",
  },
  {
    id: 3,
    name: "BRENDA FRAZIER",
    role: "Web Designer",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    text: "Faucibus tincidunt. Sed fringilla mauris sit amet nibh venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros.Donec sodales sagittis.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h3 className="text-sm uppercase font-semibold tracking-wider text-gray-600">
          Getting Into Shape
        </h3>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          WHAT DO OUR CLIENTS{" "}
          <span className="text-cyan-600">SAYS ABOUT US?</span>
        </h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="p-6 shadow-md rounded-xl bg-white border-2">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-bold">{t.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{t.role}</p>

                <FaQuoteLeft className="text-2xl text-cyan-600 mx-auto mb-2" />
                <p className="text-gray-600 text-sm leading-relaxed">
                  {t.text}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
