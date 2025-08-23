import React from 'react';
import { FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start">
          
          {/* Left Section: Brand Name and Tagline */}
          <div className="mb-6 md:mb-0">
            <h1 className="text-4xl font-bold text-cyan-500">BodyShape</h1>
            
            <p className="mt-4 text-gray-400 text-sm md:text-base">
              <span className="block">"Malfit Gym is where focus,</span>
              <span className="block">strength, and transformation</span>
              <span className="block">come together to build your best self."</span>
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="flex flex-col md:ml-12 mb-6 md:mb-0">
            <h3 className="text-xl font-semibold text-cyan-500">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li>Home</li>
              <li>About Us</li>
              <li>Pricing Plans</li>
              <li>Schedule</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Explore Our Programs Section */}
          <div className="flex flex-col md:ml-12 mb-6 md:mb-0">
            <h3 className="text-xl font-semibold text-cyan-500">Explore Our Programs</h3>
            <ul className="mt-4 space-y-2">
              <li>GYM</li>
              <li>Strength</li>
              <li>HIIT Class</li>
              <li>Crossfit</li>
              <li>Nutrition Coaching</li>
            </ul>
          </div>

          

          {/* Contact Info Section */}
          <div className="flex flex-col md:ml-12">
            <h3 className="text-xl font-semibold text-cyan-500">Contact Info</h3>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center">
                <FaMapMarkerAlt className="mr-2 text-cyan-500" />
                123 Fitness Street, Tokyo, Japan
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-2 text-cyan-500" />
                +81 123-456-7890
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-2 text-cyan-500" />
                support@fitmal.com
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
