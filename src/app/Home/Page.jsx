'use client'

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Users, Star, Menu, X } from 'lucide-react';

const TravelHeroPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: ''
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', destination: '', message: '' });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-20">
          <div className="flex flex-col space-y-4 px-4">
            <a href="#home" className="text-gray-700 text-lg py-2">Home</a>
            <a href="#about" className="text-gray-700 text-lg py-2">About</a>
            <a href="#contact" className="text-gray-700 text-lg py-2">Contact</a>
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=800&fit=crop" 
            alt="Travel Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 "></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
            Discover Your Next
            <span className="block bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
  Adventure
</span>

          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-slide-up animation-delay-300">
            Explore the world's most beautiful destinations with us
          </p>
          <button className="bg-gradient-to-r from-[#2B7775] to-[#4BA19F] text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-[#1F5C5A] hover:to-[#3A807E] transition-all transform hover:scale-105 animate-slide-up animation-delay-500">
            Start Your Journey 
          </button>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#2B7775] mb-6">About WanderLust</h2>
              <p className="text-lg text-gray-600 mb-6">
                With over 15 years of experience in the travel industry, WanderLust has been creating unforgettable journeys for thousands of travelers. We specialize in curating unique experiences that connect you with the heart and soul of every destination.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our expert team of travel consultants works tirelessly to ensure every trip is perfectly tailored to your preferences, budget, and dreams. From exotic beach destinations to thrilling mountain adventures, we make your travel dreams come true.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2B7775] mb-2">15+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2B7775] mb-2">10K+</div>
                  <div className="text-gray-600">Happy Travelers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2B7775] mb-2">100+</div>
                  <div className="text-gray-600">Destinations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2B7775] mb-2">24/7</div>
                  <div className="text-gray-600">Support</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=600&h=400&fit=crop" 
                alt="About Us"
                className="rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#2B7775] text-white p-6 rounded-xl shadow-xl">
                <div className="text-2xl font-bold mb-1">4.9/5</div>
                <div className="text-sm">Customer Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tourism Content Section */}
      <section className="py-20 bg-gradient-to-br from-[#2B7775]/10 to-[#4BA19F]/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2B7775] mb-6">Explore India's Tourism Treasures</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              India offers an incredible diversity of experiences, from the snow-capped Himalayas to the pristine beaches of Goa, 
              from ancient heritage sites to modern metropolitan cities. Our carefully crafted tour packages showcase the best 
              of India's rich culture, stunning landscapes, and warm hospitality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#2B7775]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-[#2B7775]" />
              </div>
              <h3 className="text-xl font-bold text-[#2B7775] mb-3">Heritage Tours</h3>
              <p className="text-gray-600">
                Discover India's rich history through our heritage tours covering iconic monuments, 
                ancient temples, and UNESCO World Heritage sites across the country.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#2B7775]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#2B7775]" />
              </div>
              <h3 className="text-xl font-bold text-[#2B7775] mb-3">Adventure Tourism</h3>
              <p className="text-gray-600">
                Experience thrilling adventures including trekking in the Himalayas, white water rafting, 
                desert safaris, and wildlife expeditions in India's diverse landscapes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#2B7775]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-[#2B7775]" />
              </div>
              <h3 className="text-xl font-bold text-[#2B7775] mb-3">Cultural Immersion</h3>
              <p className="text-gray-600">
                Immerse yourself in India's vibrant culture through local festivals, traditional cuisine, 
                art forms, and authentic experiences with local communities.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-[#2B7775] mb-6 text-center">Why Choose India for Your Next Adventure?</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-[#2B7775] mb-3">Diverse Destinations</h4>
                <p className="text-gray-600 mb-4">
                  From the royal palaces of Rajasthan to the serene backwaters of Kerala, from the bustling markets 
                  of Delhi to the peaceful hill stations of Himachal Pradesh, India offers something for every traveler.
                </p>

                <h4 className="text-lg font-semibold text-[#2B7775] mb-3">Rich Cultural Heritage</h4>
                <p className="text-gray-600">
                  Experience 5000 years of history through magnificent monuments, ancient temples, colorful festivals, 
                  and diverse traditions that vary from state to state.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-[#2B7775] mb-3">Affordable Luxury</h4>
                <p className="text-gray-600 mb-4">
                  Enjoy world-class accommodation, gourmet cuisine, and premium experiences at prices that offer 
                  exceptional value for money compared to other global destinations.
                </p>

                <h4 className="text-lg font-semibold text-[#2B7775] mb-3">Warm Hospitality</h4>
                <p className="text-gray-600">
                  Experience the legendary Indian hospitality where guests are treated as gods. Our local guides 
                  and partners ensure you feel welcomed and safe throughout your journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Host Listing Section */}
      <section className="py-20 bg-[#2B7775] text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Become Our Partner</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Are you a hotel owner, tour operator, or local guide? Join our network of trusted partners 
            and showcase your services to thousands of travelers worldwide.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-[#1F5C5A] p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Hotels & Resorts</h3>
              <p className="text-gray-200 mb-4">List your property and reach travelers looking for authentic accommodation experiences.</p>
              <button className="bg-[#4BA19F] text-white px-6 py-2 rounded-lg hover:bg-[#3A807E] transition-colors">
                List Your Property
              </button>
            </div>
            
            <div className="bg-[#1F5C5A] p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Tour Operators</h3>
              <p className="text-gray-200 mb-4">Partner with us to offer your unique tour packages to our global audience.</p>
              <button className="bg-[#4BA19F] text-white px-6 py-2 rounded-lg hover:bg-[#3A807E] transition-colors">
                Become Partner
              </button>
            </div>
            
            <div className="bg-[#1F5C5A] p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Local Guides</h3>
              <p className="text-gray-200 mb-4">Share your local expertise and earn by guiding travelers in your city.</p>
              <button className="bg-[#4BA19F] text-white px-6 py-2 rounded-lg hover:bg-[#3A807E] transition-colors">
                Join as Guide
              </button>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-[#2B7775] to-[#4BA19F] p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Grow Your Business?</h3>
            <p className="text-lg mb-6">Contact our partnership team to learn about commission structures, marketing support, and growth opportunities.</p>
            <button className="bg-white text-[#2B7775] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Contact Partnership Team
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2B7775] mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">Ready to plan your next adventure? Contact us today!</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Company Details */}
            <div className="bg-gradient-to-br from-[#2B7775]/10 to-[#4BA19F]/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-[#2B7775] mb-6">WanderLust Travel Agency</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2B7775] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2B7775] mb-1">Address</h4>
                    <p className="text-gray-600">
                      123 Travel Street, Tourism District<br />
                      New Delhi, India - 110001
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2B7775] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2B7775] mb-1">Phone</h4>
                    <p className="text-gray-600">+91 98765 43210</p>
                    <p className="text-gray-600">+91 87654 32109</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2B7775] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2B7775] mb-1">Email</h4>
                    <p className="text-gray-600">info@wanderlust.com</p>
                    <p className="text-gray-600">bookings@wanderlust.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#2B7775] rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2B7775] mb-1">Business Hours</h4>
                    <p className="text-gray-600">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                    <p className="text-gray-600">Sunday: 10:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
             
            </div>
            
            {/* Contact Form */}
            <div className="bg-white">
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
                      <label className="block text-sm font-semibold text-[#2B7775] mb-2">Preferred Destination</label>
                      <select
                        name="destination"
                        value={formData.destination}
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
                      placeholder="Tell us about your travel plans, budget, and preferences..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#2B7775] to-[#4BA19F] text-white py-4 px-6 rounded-lg font-semibold hover:from-[#1F5C5A] hover:to-[#3A807E] transition-all transform hover:scale-105 shadow-lg"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

  
     
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
        
        .animation-delay-300 {
          animation-delay: 0.3s;
          animation-fill-mode: both;
        }
        
        .animation-delay-500 {
          animation-delay: 0.5s;
          animation-fill-mode: both;
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default TravelHeroPage;