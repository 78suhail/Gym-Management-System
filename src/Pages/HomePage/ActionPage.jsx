import React from "react";
import { FaCheck } from "react-icons/fa";

const ActionPage = () => {
  return (
    <div className="w-full ">
      {/* Action Section */}
      <section className="relative w-full bg-white py-16 px-6 md:px-20 flex flex-col lg:flex-row items-center gap-12 max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="flex-1 max-w-xl">
          <p className="text-gray-500 uppercase font-semibold tracking-wide">
            WAKE UP IT’S TIME
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-snug">
            Take The <span className="text-cyan-500">Action</span>
          </h2>
          <p className="italic text-lg text-gray-700 mb-5">
            Start Your Training With Our Professional Trainers
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Build your strength, confidence, and stamina with our guided
            training programs. Stay motivated with the best-in-class facilities
            and expert mentorship.
          </p>

          {/* Services List */}
          <div className="grid grid-cols-2 gap-4 bg-cyan-50 p-6 rounded-xl shadow-sm mb-8">
            <p className="flex items-center gap-2 text-gray-700">
              <FaCheck className="text-cyan-500" /> Personal Training
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <FaCheck className="text-cyan-500" /> Body Building
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <FaCheck className="text-cyan-500" /> Boxing Classes
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <FaCheck className="text-cyan-500" /> Cardio & More
            </p>
          </div>

          <button className="bg-cyan-500 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-cyan-600 transition">
            Get Started
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative max-w-lg group">
          <img
            src="/se-1-3.jpg"
            alt="Bodybuilder"
            className="max-h-[500px] object-contain mx-auto drop-shadow-xl rounded-lg transform transition-transform duration-500 group-hover:scale-105"
          />
          {/* Experience Box */}
          <div
            className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 
            bg-cyan-500 text-white px-8 py-6 rounded-2xl shadow-xl text-center 
            transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:bg-cyan-600"
          >
            <h3 className="text-4xl font-extrabold">20+</h3>
            <p className="uppercase text-sm tracking-wider">Years Experience</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ActionPage;
