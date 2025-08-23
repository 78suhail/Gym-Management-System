import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import HomePage from "./Pages/HomePage/HomePage";
import Footer from "./components/Footer/Footer";
import AboutUs from "./Pages/About-us/AboutUs";
import PricingPlans from "./Pages/PricingPlans/PricingPlans";
import Schedule from "./Pages/Schedule/Schedule";
import Team from "./Pages/Team/Team";
import ContactUs from "./Pages/Contact-Us/ContactUs";
import OurTeam from "./Pages/OurTeam/OurTeam";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/pricing-plans" element={<PricingPlans/>} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/teams" element={<Team />} />
        <Route path="/team" element={<OurTeam />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
