import React from "react";
import { FaDumbbell, FaAppleAlt, FaUtensils } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Our Classes",
    description:
      "Engaging workout sessions designed for all levels to help you stay consistent and strong.",
    icon: <FaDumbbell className="text-cyan-500 text-5xl mb-4" />,
  },
  {
    id: 2,
    title: "Health & Fitness",
    description:
      "Comprehensive programs that balance strength, stamina, and overall well-being.",
    icon: <FaAppleAlt className="text-cyan-500 text-5xl mb-4" />,
  },
  {
    id: 3,
    title: "Right Nutrition",
    description:
      "Personalized diet guidance to fuel your body and achieve long-term results.",
    icon: <FaUtensils className="text-cyan-500 text-5xl mb-4" />,
  },
];

const ServicesSection = () => {
  return (
    <section className=" py-16 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
          What We Offer
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Transform your lifestyle with expert guidance, structured classes, and
          balanced nutrition.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {services.map((service) => (
          <div
            key={service.id}
            className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 flex flex-col items-center text-center group"
          >
            {/* Icon */}
            <div className="bg-cyan-100 p-6 rounded-full mb-6 group-hover:scale-110 transform transition duration-300">
              {service.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              {service.description}
            </p>

            {/* Link */}
            <a
              href="#"
              className="text-cyan-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all"
            >
              Read More <span>&rarr;</span>
            </a>

            {/* Big background number */}
            <span className="absolute -top-6 -left-6 text-gray-200 text-8xl font-extrabold opacity-10 select-none">
              {service.id}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
