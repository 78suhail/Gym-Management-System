import React from "react";
import { FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const services = [
  {
    id: "01",
    title: "Engine Diagnostics",
    image: "/pic1.ff6bf0763a27e7271ff4.jpg",
    description: "Advanced engine check-up services to ensure smooth performance, reliability, and long-lasting efficiency.",
  },
  {
    id: "02",
    title: "Health & Fitness",
    image: "/pic2.1fadd18c923ba8c6c137.jpg",
    description: "Stay fit and healthy with personalized fitness programs, workouts, and lifestyle guidance.",
  },
  {
    id: "03",
    title: "Gym & Exercise",
    image: "/pic3.67fb82f34752f300f911.jpg",
    description: "Modern gym equipment and expert trainers to help you build strength, endurance, and confidence.",
  },
  {
    id: "04",
    title: "Health Motivation",
    image: "/pic1.32a0dbcc0dfa60726bfc.jpg",
    description: "Boost your mindset and motivation with inspiring sessions that keep you moving toward your goals.",
  },
];

  const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const ServicesSection2 = () => {
  return (
    <section className="py-2 px-4 md:px-16 ">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12 flex-col md:flex-row">
          <div>
            <p className="text-sm text-gray-500 uppercase mb-2">Our Service</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Bring Your Fitness <span className="text-teal-400">Ideas To Life</span>
            </h2>
          </div>
          <Link to ="/schedule" onClick={scrollToTop}>
          <button className="mt-4 md:mt-0 bg-teal-400 text-white px-6 py-2 rounded inline-flex items-center hover:bg-teal-500 transition">
            View All <FiChevronRight className="ml-2" />
          </button>
          </Link>
        </div>

        {/* Cards - 2 per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative w-full aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-lg"
            >
              {/* Background Image */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition"></div>

              {/* Text Overlay */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
                <span className="text-lg font-bold">{service.id}</span>
                <h3 className="text-2xl font-semibold mt-2">{service.title}</h3>
                <p className="text-sm mt-2 max-w-xs">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection2;
