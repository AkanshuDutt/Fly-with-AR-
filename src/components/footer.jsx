'use client'

import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  ChevronRight, 
  Compass, 
  Heart, 
  Plus, 
  X 
} from 'lucide-react';

const Footer = () => {
  const [socialMenuOpen, setSocialMenuOpen] = useState(false);

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: 'https://facebook.com' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com' },
  ];

  return (
    <footer className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2B7775 0%, #0F3938 50%, #D9F2F1 100%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white opacity-5 -translate-x-32 -translate-y-32"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white opacity-5 translate-x-48 translate-y-48"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 rounded-full bg-white opacity-5"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-white mb-4 tracking-wide">
                  Wanderlust Travel
                </h2>
                <p className="text-gray-100 text-lg leading-relaxed max-w-md">
                  Crafting unforgettable journeys that connect you with the heart of every destination. Explore the world with us, one adventure at a time.
                </p>
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white bg-opacity-20">
                    <Compass className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-100">Adventure</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white bg-opacity-20">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-100">Authenticity</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white bg-opacity-20">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-100">Discovery</span>
                </div>
              </div>
              {/* Social Media */}
              <div>
                <h4 className="text-white font-semibold mb-4 text-lg">Follow Our Adventures</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full flex items-center justify-center border border-white border-opacity-30 hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-125 hover:rotate-12 hover:shadow-lg"
                      style={{ transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.25) rotate(12deg)';
                        e.currentTarget.style.boxShadow = '0 10px 20px rgba(255,255,255,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <social.icon className="w-6 h-6 text-white" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Travel Resources */}
            <div>
              <h4 className="text-white font-bold mb-6 text-xl">Travel Resources</h4>
              <div className="space-y-3">
                {['Travel Guides', 'Trip Planner', 'Travel Tips', 'Blog', 'FAQs', 'Contact Us'].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="flex items-center text-gray-100 hover:text-white transition-colors duration-300 group"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact & Newsletter */}
            <div>
              <h4 className="text-white font-bold mb-6 text-xl">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center mt-1 bg-white bg-opacity-20">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-100 leading-relaxed">
                      456 Wanderlust Way<br />
                      Adventure City, AC 67890<br />
                      United States
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white bg-opacity-20">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-100">+1 (555) 987-6543</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white bg-opacity-20">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-100">explore@wanderlusttravel.com</p>
                  </div>
                </div>
              </div>
              {/* Newsletter */}
              <div className="mt-8">
                <h5 className="text-white font-semibold mb-4">Travel Updates</h5>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email for travel inspiration"
                    className="flex-1 px-4 py-3 rounded-l-lg bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 text-white placeholder-gray-200 focus:outline-none focus:bg-opacity-30"
                  />
                  <button
                    className="px-6 py-3 rounded-r-lg bg-white text-opacity-90 font-semibold hover:bg-opacity-100 transition-all duration-300"
                    style={{ color: '#2B7775' }}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Popular Destinations */}
          <div className="mt-16">
            <h4 className="text-white font-bold mb-6 text-xl text-center">Explore Our Destinations</h4>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  name: 'Paris, France',
                  img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                },
                {
                  name: 'Santorini, Greece',
                  img: 'https://images.unsplash.com/photo-1505761671935-7f7a2c3b8c8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                },
                {
                  name: 'Kyoto, Japan',
                  img: 'https://images.unsplash.com/photo-1528164344705-7da2a7c3a8c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                },
                {
                  name: 'Cape Town, South Africa',
                  img: 'https://images.unsplash.com/photo-1580060839134-fdf907e51988?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                },
              ].map((destination) => (
                <a
                  key={destination.name}
                  href="#"
                  className="relative rounded-lg overflow-hidden group"
                >
                  <img
                    src={destination.img}
                    alt={destination.name}
                    className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#2B7775] bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white font-semibold">{destination.name}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white border-opacity-20">
          <div className="container mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-100 text-center md:text-left">
                <p>&copy; 2025 Wanderlust Travel. All rights reserved.</p>
              </div>
              <div className="flex flex-wrap justify-center space-x-6 text-sm">
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Support'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-100 hover:text-white transition-colors duration-300"
                  >
                    {item}
                  </a>
                ))}
              </div>
              <div className="flex items-center space-x-2 text-gray-100">
                <Compass className="w-4 h-4" />
                <span className="text-sm">Crafted with ❤️ for explorers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <button
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-20"
          style={{ background: 'linear-gradient(135deg, #2B7775, #0F3938)' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ChevronRight className="w-6 h-6 text-white transform -rotate-90" />
        </button>

        {/* Floating Social Media Button */}
        <div className="fixed bottom-8 left-8 z-20">
          <div
            className={`absolute bottom-16 left-0 transition-all duration-500 ${
              socialMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            {socialLinks.map((social, index) => (
              <div
                key={social.name}
                className={`mb-4 transform transition-all duration-300 ${
                  socialMenuOpen ? 'translate-y-0 scale-100' : 'translate-y-8 scale-75'
                }`}
                style={{
                  transitionDelay: socialMenuOpen ? `${index * 100}ms` : `${(socialLinks.length - index) * 50}ms`,
                }}
              >
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:rotate-12 group"
                  style={{ background: 'linear-gradient(135deg, #2B7775, #0F3938)' }}
                >
                  <social.icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            ))}
          </div>
          <button
            onClick={() => setSocialMenuOpen(!socialMenuOpen)}
            className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 transform hover:scale-110"
            style={{ background: 'linear-gradient(135deg, #2B7775, #0F3938)' }}
          >
            <div className={`transition-transform duration-300 ${socialMenuOpen ? 'rotate-45' : 'rotate-0'}`}>
              {socialMenuOpen ? <X className="w-6 h-6 text-white" /> : <Plus className="w-6 h-6 text-white" />}
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;