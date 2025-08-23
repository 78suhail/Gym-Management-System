import React from "react";
import ImageSwiper from "../ImageSwiper/ImageSwiper";
import { FaArrowRight, FaDumbbell, FaRunning, FaCrosshairs, FaFistRaised, FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const AboutUs = () => {
  const slides = [
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "About Us" },
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "About Us" },
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "About Us" },
  ];

  const services = [
    { icon: <FaDumbbell className="text-cyan-500" />, label: "Gym", value: 90 },
    { icon: <FaRunning className="text-cyan-500" />, label: "Yoga", value: 85 },
    { icon: <FaCrosshairs className="text-cyan-500" />, label: "Build Body", value: 95 },
    { icon: <FaFistRaised className="text-cyan-500" />, label: "Martial Arts", value: 80 },
  ];

  return (
    <>
      {/* Swiper Section */}
      <div>
        <ImageSwiper slides={slides} />
      </div>

      {/* About Section */}
      <section className="text-white py-12 ">
        {/* Heading */}
        <div className="flex items-center justify-center gap-3 mb-16">
          <FaUserCircle className="text-cyan-500 text-4xl" />
          <h2 className="text-4xl font-bold text-center text-cyan-500">About Us</h2>
        </div>

        {/* Content */}
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 lg:flex lg:items-center gap-8">
          {/* Left Image */}
          <div className="lg:w-1/2 w-full mb-8 lg:mb-0 overflow-hidden rounded-lg shadow-lg relative group">
            <img
              src="/powerful-stylish-bodybuilder-with-tattoo-his-arm-doing-exercises-with-dumbbells-isolated-dark-background.jpg"
              alt="GymFit"
              className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center text-center px-4">
              <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                Join Us Today!
              </h3>
            </div>
          </div>

          {/* Right Text */}
          <div className="lg:w-1/2 w-full text-center lg:text-left lg:pl-16">
            <h2 className="text-3xl md:text-4xl font-bold text-cyan-500 mb-4">ABOUT BODYSHAPE</h2>
            <p className="text-gray-400 mb-6">
              At our gym, we are dedicated to helping you achieve your fitness goals in a safe, motivating, and supportive environment.
            </p>
            <p className="text-gray-400 mb-6">
              Whether you’re a beginner or a seasoned athlete, our goal is to inspire and guide you on your journey to a healthier, stronger, and more confident version of yourself.
            </p>
            <Link to="/contact">
            <button className="w-full lg:w-auto bg-cyan-500 text-white px-6 py-3 rounded-full shadow hover:bg-cyan-600 transition flex items-center justify-center gap-2">
              Get Started <FaArrowRight className="text-white" />
            </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-screen-xl mx-auto px-4 md:px-8 lg:flex lg:items-center lg:flex-row-reverse gap-8 py-12">
        {/* Image */}
        <div className="lg:w-1/2 w-full mb-8 lg:mb-0 overflow-hidden rounded-lg shadow-lg relative group">
          <img
            src="/woman-with-visible-abs-doing-fitness.jpg"
            alt="Why Choose Us"
            className="w-full h-full object-cover transform transition-transform duration-700 ease-in-out group-hover:scale-110"
          />
          <div className="absolute inset-0 flex items-center justify-center text-center px-4">
            <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              Join Us Today!
            </h3>
          </div>
        </div>

        {/* Text + Progress Bars */}
        <div className="lg:w-1/2 w-full lg:pr-16">
          <h2 className="text-3xl md:text-4xl font-bold text-cyan-500 mb-4">WHY CHOOSE US</h2>
          <p className="text-gray-400 mb-6">
            Our gym provides a safe, motivating, and fully equipped environment for all fitness levels.
          </p>

          <div className="space-y-6">
            {services.map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-1">
                  <span className="flex items-center gap-2">{item.icon} {item.label}</span>
                  <span className="text-gray-400">{item.value}%</span>
                </div>
                <div className="w-full bg-gray-700 h-2 rounded-full">
                  <div className="bg-cyan-500 h-2 rounded-full" style={{ width: `${item.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
