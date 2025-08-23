import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { HiLocationMarker, HiPhone, HiMail } from "react-icons/hi";
import { Link } from "react-router-dom";

const ContactPage = () => {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className=" flex flex-col lg:flex-row px-4 md:px-8 lg:px-12 py-14 gap-12 max-w-7xl mx-auto">
      {/* Left Section */}
      <div className="lg:w-1/2 flex flex-col gap-8">
        <h2 className="text-5xl font-extrabold">
          Contact <span className="text-cyan-500">Info</span>
        </h2>
        <p className="text-gray-600 text-lg">
          Fill up the form and our team will get back to you within 24 hours.
        </p>

        <div className="space-y-4">
          <div className="flex items-center gap-4 text-gray-700">
            <HiLocationMarker className="text-cyan-500 w-7 h-7" />
            <span>832 Thompson Drive, San Francisco CA 94107, United States</span>
          </div>

          <div className="flex items-center gap-4 text-gray-700">
            <HiPhone className="text-cyan-500 w-7 h-7" />
            <span>+1 394-091-3312</span>
          </div>

          <div className="flex items-center gap-4 text-gray-700">
            <HiMail className="text-cyan-500 w-7 h-7" />
            <span>info@yourcompany.com</span>
          </div>

          <div className="flex gap-4 mt-2">
            {[FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp].map((Icon, idx) => (
              <Icon
                key={idx}
                className="w-10 h-10 p-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition"
              />
            ))}
          </div>
        </div>

        <div className="bg-gray-900 text-white p-6 mt-8 rounded-xl shadow-lg">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-gray-300">Monday – Friday:</p>
              <p className="text-cyan-500 font-semibold">07:00 – 21:00</p>
            </div>
            <div>
              <p className="text-gray-300">Saturday:</p>
              <p className="text-cyan-500 font-semibold">07:00 – 16:00</p>
            </div>
          </div>
          <p className="text-gray-300 mb-2">Sunday Closed</p>
          <Link to="/schedule" onClick={scrollToTop}>
          <button className="bg-cyan-500 text-white px-5 py-2 font-semibold rounded-lg hover:bg-cyan-600 transition">
            More Info
          </button>
          </Link>
        </div>
      </div>

      {/* Right Section */}
      <div className="lg:w-1/2 bg-cyan-500 text-white p-6 md:p-8 rounded-xl shadow-lg flex flex-col gap-4">
        <h2 className="text-4xl font-bold">Write Us A Message</h2>
        <p className="text-gray-100">
          Have questions or want to work with us? Send a message and we’ll respond shortly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="border-b border-white bg-transparent py-1 focus:outline-none placeholder-gray-100"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-semibold">Email Address</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="border-b border-white bg-transparent py-2 focus:outline-none placeholder-gray-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold">Phone Number</label>
            <input
              type="text"
              placeholder="Enter your phone number"
              className="border-b border-white bg-transparent py-1 focus:outline-none placeholder-gray-100"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-semibold">Subject</label>
            <input
              type="text"
              placeholder="Brief subject line"
              className="border-b border-white bg-transparent py-1 focus:outline-none placeholder-gray-100"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label className="font-semibold">Message</label>
          <textarea
            placeholder="Dear Sir/Madam"
            className="border-b border-white bg-transparent py-1 focus:outline-none placeholder-gray-100 resize-none"
            rows={4}
          />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" className="accent-white" />
          <span className="text-gray-100 text-sm">Accept terms & conditions</span>
        </div>

        <button className="bg-white text-cyan-500 font-bold px-6 py-2 rounded-lg self-end hover:bg-gray-100 transition">
          Submit
        </button>
      </div>
    </div>
  );
};

export default ContactPage;
