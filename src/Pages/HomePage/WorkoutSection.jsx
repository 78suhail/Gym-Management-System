import React from "react";
import { FaDumbbell } from "react-icons/fa";

const WorkoutSection = () => {
  return (
    <section className="py-16 px-4 md:px-16 mt-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
        {/* Image with Hover Zoom */}
        <div className="relative w-full md:w-1/2">
          <div className="overflow-hidden rounded-lg">
            <img
              src="/after.f0d98e88b41132a80610.jpg"
              alt="Before Workout"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full flex items-center">
              <div className="w-12 h-12 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center cursor-pointer">
                <FaDumbbell className="text-xl text-gray-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="w-full md:w-1/2">
          <p className="text-sm text-gray-500 uppercase mb-2">Gym Time</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Workout Routine for Better{" "}
            <span className="text-teal-500">Fitness Results</span>
          </h2>
          <p className="text-gray-600">
            Transform your fitness journey with our scientifically-designed
            workout routines that deliver real results. Whether you're a
            beginner taking your first steps or an experienced athlete pushing
            new limits, our comprehensive training programs are tailored to
            maximize your strength, endurance, and overall wellness. Start
            building the healthier, stronger version of yourself today.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSection;
