import React from "react";
import ImageSwiper from "../ImageSwiper/ImageSwiper";
import { FaCheckCircle, FaRegStar, FaGem, FaTrophy } from "react-icons/fa";
import Testimonials from "../testimonials/Testimonials";

const PricingPlans = () => {
  const slides = [
    {
      image: "/incognito-man-building-biceps-with-barbell.jpg",
      text: "Pricing Plans",
    },
    {
      image: "/incognito-man-building-biceps-with-barbell.jpg",
      text: "Pricing Plans",
    },
    {
      image: "/incognito-man-building-biceps-with-barbell.jpg",
      text: "Pricing Plans",
    },
  ];

  const plans = [
    {
      name: "Standard",
      duration: "For 1 Month",
      price: "$99",
      icon: <FaRegStar className="text-cyan-600 text-3xl" />, 
      features: [
        "Free Riding",
        "Yoga Meditation",
        "Unlimited Equipments",
        "Personal Trainer",
      ],
    },
    {
      name: "Premium",
      duration: "For 6 Month",
      price: "$149",
      icon: <FaGem className="text-cyan-600 text-3xl" />,
      features: [
        "Free Riding",
        "Yoga Meditation",
        "Unlimited Equipments",
        "Personal Trainer",
      ],
    },
    {
      name: "Platinum",
      duration: "For 1 Year",
      price: "$249",
      icon: <FaTrophy className="text-cyan-600 text-3xl" />, 
      features: [
        "Free Riding",
        "Yoga Meditation",
        "Unlimited Equipments",
        "Personal Trainer",
      ],
    },
  ];

  return (
    <>
      <ImageSwiper slides={slides} />
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Find The Perfect Plan
          </h2>
          <p className="text-cyan-600 font-medium mb-12 relative inline-block">
            pricing table
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-cyan-600"></span>
          </p>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-2xl border-2 p-6 hover:shadow-2xl transition duration-300"
              >
                {/* Title */}
                <div className="flex items-center justify-center gap-2 text-gray-500 py-3 px-6 font-semibold">
                  {plan.icon}
                  <span>{plan.name}</span>
                </div>

                {/* Duration & Price */}
                <p className="text-gray-600 font-medium">{plan.duration}</p>
                <h3 className="text-3xl font-bold text-cyan-600 mt-2 mb-4">
                  {plan.price}
                </h3>

                <hr className="my-6" />

                {/* Features */}
                <ul className="text-gray-700 space-y-3 text-left">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <FaCheckCircle className="text-cyan-600" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button className="mt-6 w-full bg-cyan-600 hover:bg-cyan-700 text-white font-medium py-3 rounded-md transition">
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div>
        <Testimonials />
      </div>
    </>
  );
};

export default PricingPlans;
