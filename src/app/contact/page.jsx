'use client'

import React, { useState, useEffect } from 'react';
import Head from 'next/head';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPopup, setShowPopup] = useState(false); // Fixed casing

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setShowPopup(true); // Show the popup
      setFormData({ name: '', email: '', phone: '', inquiryType: '', message: '' });
      
      // Auto-hide popup after 3 seconds
      setTimeout(() => {
        setShowPopup(false);
      }, 3000);
    }, 1000); // Delay for submitting animation
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Disable body scroll when popup is open
  useEffect(() => {
    if (showPopup) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto'; // Cleanup
    };
  }, [showPopup]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-19 transition-all duration-500 ease-in-out">
      <Head>
        <title>Contact Us | Fly with AR²</title>
        <meta name="description" content="Get in touch with Fly with AR² for inquiries about tours, packages, and more." />
      </Head>

      {/* Company Name */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-[#2a9d8f] mb-12 animate-fadeInDown hover:text-[#264653] transition-colors duration-300">
         Contact Us
      </h1>

      <div className="max-w-4xl w-full px-6">
        <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-[#2B7775] mb-6">Send us a Message</h3>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#2B7775] mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B7775] focus:border-transparent outline-none transition-all"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#2B7775] mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B7775] focus:border-transparent outline-none transition-all"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#2B7775] mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B7775] focus:border-transparent outline-none transition-all"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#2B7775] mb-2">Inquiry Type</label>
                <select
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B7775] focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select inquiry type</option>
                  <option value="packages">Packages Related Inquiry</option>
                  <option value="help">Help and Support</option>
                  <option value="visa">Visa Assistance</option>
                  <option value="booking">Booking Inquiry</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#2B7775] mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B7775] focus:border-transparent outline-none transition-all resize-none"
                placeholder="Tell us about your inquiry or feedback..."
              ></textarea>
            </div>

            <button
              type="submit"
              className={`w-full bg-gradient-to-r from-[#2B7775] to-[#4BA19F] text-white py-4 px-6 rounded-lg font-semibold hover:from-[#1F5C5A] hover:to-[#3A807E] transition-all transform ${isSubmitted ? 'animate-submit-pulse' : 'hover:scale-105'} shadow-lg`}
            >
              {isSubmitted ? 'Submitting...' : 'Send Message'}
            </button>
          </form>

          {showPopup && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fadeIn"
              role="dialog"
              aria-modal="true"
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center transform scale-100 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-[#2B7775] mb-4">Success!</h3>
                <p className="text-gray-700 mb-6">Thank you! We will contact you soon.</p>
                <button
                  onClick={() => setShowPopup(false)}
                  className="bg-[#2B7775] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#1F5C5A] transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes submit-pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeInDown { animation: fadeInDown 0.8s ease-in-out; }
        .animate-submit-pulse { animation: submit-pulse 1s ease-in-out; }
        .animate-fadeIn { animation: fadeIn 0.5s ease-in-out; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default ContactPage;