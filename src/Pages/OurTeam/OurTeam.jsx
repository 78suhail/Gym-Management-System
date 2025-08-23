import React, { useState } from "react";
import Pagination from "@mui/material/Pagination";
import ImageSwiper from "../ImageSwiper/ImageSwiper";
import { FaFacebookF, FaTwitter, FaInstagram, FaUsers } from "react-icons/fa";

const slides = [
  { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Team" },
  { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Team" },
  { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Team" },
];

const defaultSocials = [
  { icon: <FaFacebookF />, link: "#" },
  { icon: <FaTwitter />, link: "#" },
  { icon: <FaInstagram />, link: "#" },
];

const teamMembers = [
  {
    name: "Mac Alexixe",
    role: "CEO & Founder",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    socials: defaultSocials,
    highlight: true,
  },
  {
    name: "Alex Julian",
    role: "Instructor",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=300&fit=crop&crop=face",
    socials: defaultSocials,
  },
  {
    name: "Jenifer Lopez",
    role: "Instructor",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    socials: defaultSocials,
  },
  {
    name: "Henry Joseph",
    role: "Senior Instructor",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=300&fit=crop&crop=face",
    socials: defaultSocials,
  },
    {
    name: "Mac Alexixe",
    role: "CEO & Founder",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    socials: defaultSocials,
    highlight: true,
  },
  {
    name: "Alex Julian",
    role: "Instructor",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=300&fit=crop&crop=face",
    socials: defaultSocials,
  },
  {
    name: "Jenifer Lopez",
    role: "Instructor",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    socials: defaultSocials,
  },
  {
    name: "Henry Joseph",
    role: "Senior Instructor",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=300&fit=crop&crop=face",
    socials: defaultSocials,
  },
  // Add more members if needed
];

const TeamCard = ({ member }) => (
  <div className="relative rounded-2xl shadow-lg bg-white flex flex-col items-center p-4 transition-all duration-300 border-2 hover:border-cyan-500">
    <div className="relative group w-56 h-56 mb-4 overflow-hidden rounded-xl">
      <img
        src={member.image}
        alt={member.name}
        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
      />
      {member.socials?.length > 0 && (
        <div className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
          {member.socials.map((s, i) => (
            <a
              key={i}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white shadow p-2 rounded-full text-cyan-700 hover:bg-cyan-600 hover:text-white transition"
            >
              {s.icon}
            </a>
          ))}
        </div>
      )}
    </div>
    <div className="text-xs text-cyan-700 font-semibold mb-1">
      {member.role}
    </div>
    <div className="text-lg font-bold text-gray-900 mb-2">{member.name}</div>
  </div>
);

const MEMBERS_PER_PAGE = 8;

const OurTeam = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(teamMembers.length / MEMBERS_PER_PAGE);

  const startIdx = (currentPage - 1) * MEMBERS_PER_PAGE;
  const currentMembers = teamMembers.slice(
    startIdx,
    startIdx + MEMBERS_PER_PAGE
  );

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <>
      {/* Swiper */}
      <div>
        <ImageSwiper slides={slides} />
      </div>

      <div className="bg-white min-h-screen pb-12 py-12">
        {/* Heading */}
        <div className="text-center mb-12 px-4 sm:px-0">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
            <FaUsers className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-600" />
            <span>Meet Our Expert Trainers</span>
          </h1>
          <p className="text-gray-600 text-sm sm:text-lg">
            Professional fitness coaches dedicated to your success
          </p>
        </div>

        {/* Team Grid */}
        <div className="max-w-6xl mx-auto py-6 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {currentMembers.map((member, idx) => (
            <TeamCard key={startIdx + idx} member={member} />
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-center items-center mt-8">
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
            size="large"
          />
        </div>
      </div>
    </>
  );
};

export default OurTeam;
