import React, { useState } from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
  FaDumbbell,
  FaUser,
  FaComments,
  FaPaperPlane,
  FaCheckCircle,
  FaInfoCircle,
  FaQuestionCircle,
  FaHeadset,
  FaCalendarAlt,
  FaGlobe
} from 'react-icons/fa';
import ImageSwiper from "../ImageSwiper/ImageSwiper";

const ContactUs = () => {
  const slides = [
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Contact Us" },
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Contact Us" },
    { image: "/incognito-man-building-biceps-with-barbell.jpg", text: "Contact Us" },
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: 'general'
      });
    }, 3000);
  };

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry', icon: <FaInfoCircle /> },
    { value: 'membership', label: 'Membership', icon: <FaUser /> },
    { value: 'training', label: 'Personal Training', icon: <FaDumbbell /> },
    { value: 'support', label: 'Support', icon: <FaHeadset /> },
    { value: 'feedback', label: 'Feedback', icon: <FaComments /> }
  ];

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone Numbers',
      details: ['+91-9876543210', '+91-9876543211'],
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email Addresses',
      details: ['info@fitzone.com', 'support@fitzone.com'],
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-100'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      details: ['123 Fitness Street', 'New Delhi, India 110001'],
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      icon: <FaWhatsapp />,
      title: 'WhatsApp',
      details: ['+91-9876543210', '24/7 Quick Support'],
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    }
  ];

  const operatingHours = [
    { day: 'Monday - Friday', hours: '5:00 AM - 11:00 PM' },
    { day: 'Saturday', hours: '6:00 AM - 10:00 PM' },
    { day: 'Sunday', hours: '7:00 AM - 9:00 PM' },
    { day: 'Public Holidays', hours: '8:00 AM - 6:00 PM' }
  ];

  const socialLinks = [
    { icon: <FaInstagram />, name: 'Instagram', handle: '@fitzonegym', color: 'text-pink-600', bgColor: 'bg-pink-100' },
    { icon: <FaFacebook />, name: 'Facebook', handle: '/fitzonegym', color: 'text-cyan-600', bgColor: 'bg-cyan-100' },
    { icon: <FaTwitter />, name: 'Twitter', handle: '@fitzonegym', color: 'text-sky-600', bgColor: 'bg-sky-100' },
    { icon: <FaYoutube />, name: 'YouTube', handle: '/fitzonegym', color: 'text-red-600', bgColor: 'bg-red-100' }
  ];

  const quickActions = [
    { icon: <FaCalendarAlt />, title: 'Book a Tour', desc: 'Schedule a gym tour', color: 'bg-purple-100 text-purple-600' },
    { icon: <FaUser />, title: 'Join Now', desc: 'Start membership', color: 'bg-cyan-100 text-cyan-600' },
    { icon: <FaDumbbell />, title: 'Personal Training', desc: 'Book trainer session', color: 'bg-orange-100 text-orange-600' },
    { icon: <FaQuestionCircle />, title: 'FAQ', desc: 'Get quick answers', color: 'bg-green-100 text-green-600' }
  ];

  return (
    <div>
      {/* Image Slider */}
      <div>
        <ImageSwiper slides={slides} />
      </div>

      <div className="min-h-screen bg-white p-4 mt-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
              <FaHeadset className="w-10 h-10 text-cyan-600" />
              Get in Touch
            </h1>
            <p className="text-gray-600 text-lg">We're here to help you achieve your fitness goals</p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {quickActions.map((action, index) => (
              <button key={index} className={`p-4 rounded-lg ${action.color} hover:shadow-md transition-all duration-200 text-center`}>
                <div className="text-2xl mb-2 flex justify-center">{action.icon}</div>
                <h3 className="font-semibold text-sm mb-1">{action.title}</h3>
                <p className="text-xs opacity-80">{action.desc}</p>
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column: Contact Form + Map */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Form */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <FaComments className="w-6 h-6 text-cyan-600" />
                  <h2 className="text-2xl font-bold text-gray-800">Send us a Message</h2>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-8">
                    <FaCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Message Sent Successfully!</h3>
                    <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Inquiry Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        What can we help you with?
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                        {inquiryTypes.map((type) => (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, inquiryType: type.value }))}
                            className={`p-2 rounded-lg border text-sm font-medium transition-all flex flex-col items-center gap-1 ${
                              formData.inquiryType === type.value
                                ? 'bg-cyan-600 text-white border-cyan-600'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                            }`}
                          >
                            <span className="text-base">{type.icon}</span>
                            <span className="text-xs">{type.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Personal Information */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-cya-500 focus:border-transparent"
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>

                    {/* Email and Subject */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                          placeholder="Enter your email address"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Subject
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                          placeholder="Brief subject line"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                        placeholder="Tell us more about your inquiry..."
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-4 px-6 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                    >
                      <FaPaperPlane className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* Map */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FaMapMarkerAlt className="w-5 h-5 text-cyan-600" />
                  Find Us
                </h3>
                <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden">
                  <iframe
                    title="Google Map location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.123456789!2d77.123456789!3d28.613939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0196f6abc123%3A0xabcdef123456!2s123%20Fitness%20Street%2C%20New%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1692800000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <button className="w-full mt-3 bg-red-100 hover:bg-red-200 text-red-600 py-2 rounded-lg text-sm font-medium transition-colors">
                  Open in Google Maps
                </button>
              </div>
            </div>

            {/* Right Column: Sidebar */}
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FaInfoCircle className="w-5 h-5 text-cyan-600" />
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`p-3 rounded-lg ${info.bgColor} ${info.color} flex-shrink-0`}>
                        {info.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800 mb-1">{info.title}</h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-sm text-gray-600">{detail}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operating Hours */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FaClock className="w-5 h-5 text-cyan-600" />
                  Operating Hours
                </h3>
                <div className="space-y-3">
                  {operatingHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                      <span className="font-medium text-gray-700">{schedule.day}</span>
                      <span className="text-sm text-gray-600">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FaGlobe className="w-5 h-5 text-cyan-600" />
                  Follow Us
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social, index) => (
                    <button key={index} className={`p-3 rounded-lg ${social.bgColor} ${social.color} hover:shadow-md transition-all duration-200 text-center`}>
                      <div className="text-xl mb-1 flex justify-center">{social.icon}</div>
                      <div className="text-sm font-medium">{social.name}</div>
                      <div className="text-xs opacity-80">{social.handle}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <FaPhone className="w-5 h-5 text-red-600" />
              <h3 className="text-lg font-bold text-red-800">Emergency Contact</h3>
            </div>
            <p className="text-red-700 mb-2">For urgent gym-related emergencies, please call:</p>
            <p className="text-xl font-bold text-red-800">+91-9876543999</p>
            <p className="text-sm text-red-600 mt-1">Available 24/7 for member safety and security</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
