import React from 'react';
import { ChevronRight, MapPin, Compass, Users, Star, Heart } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2B7775] via-[#0F3938] to-[#D9F2F1]">
      {/* Header Section */}
      <div className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Tropical beach"
          className="absolute inset-0 object-cover w-full h-full opacity-50"
        />
        <div className="absolute inset-0 bg-[#0F3938] opacity-40"></div>
        <div className="relative z-10 container mx-auto px-6 py-24 text-center">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-wide">
            Explore with Wanderlust
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-10 max-w-3xl mx-auto">
            Discover the world with curated adventures that spark joy, wonder, and unforgettable memories.
          </p>
          <div className="inline-flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-3 text-white">
            <Compass className="w-6 h-6 mr-3" />
            Your Journey Begins Here
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">About Wanderlust</h2>
            <div className="w-32 h-1 bg-[#2B7775] mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              At Wanderlust, we craft journeys that inspire and connect you with the soul of every destination.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1498855926480-d98e9f202712?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Mountain adventure"
                className="rounded-2xl shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                <span className="font-bold text-[#2B7775]">Wanderlust Travel</span> is your gateway to extraordinary experiences. From serene beaches to towering mountains, we design personalized travel plans that immerse you in the culture, history, and beauty of each destination. Our team of passionate explorers ensures every journey is seamless and unforgettable.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Founded with a love for adventure and discovery, we specialize in creating trips that go beyond the ordinary. Whether you're seeking a solo escape, a family getaway, or a group expedition, we tailor every detail to your desires, ensuring a journey that resonates long after you return home.
              </p>
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <Star className="w-6 h-6 text-[#2B7775]" />
                  <span className="text-gray-600 font-medium">Trusted by Thousands</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-6 h-6 text-[#2B7775]" />
                  <span className="text-gray-600 font-medium">Expert Travel Guides</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-[#F3F4F6] py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Why Choose Wanderlust?</h2>
            <div className="w-32 h-1 bg-[#2B7775] mx-auto mb-8"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-[#2B7775] rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Tailored Itineraries</h3>
              <p className="text-gray-600">Customized travel plans designed to match your interests and travel style.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-[#2B7775] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Authentic Experiences</h3>
              <p className="text-gray-600">Immerse yourself in local cultures with guided tours and unique activities.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center transform hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-[#2B7775] rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Trusted Service</h3>
              <p className="text-gray-600">24/7 support and a commitment to making your journey seamless.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-[#D9F2F1] rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-[#2B7775] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Compass className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h3>
                <div className="w-16 h-1 bg-[#2B7775] mx-auto"></div>
              </div>
              <div className="bg-white rounded-xl p-6 mb-6 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#2B7775] rounded-full flex items-center justify-center mx-auto mb-3">
                    <ChevronRight className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-[#2B7775] font-medium">Inspire Wanderlust</p>
                </div>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To inspire travelers to explore the world with curiosity, creating seamless and authentic experiences that celebrate the diversity of cultures, landscapes, and histories. We aim to make every journey a story worth sharing.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-[#D9F2F1] rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-[#2B7775] rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h3>
                <div className="w-16 h-1 bg-[#2B7775] mx-auto"></div>
              </div>
              <div className="bg-white rounded-xl p-6 mb-6 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#2B7775] rounded-full flex items-center justify-center mx-auto mb-3">
                    <Compass className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-[#2B7775] font-medium">Global Adventures</p>
                </div>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To lead the way in sustainable and transformative travel, connecting people to the world’s wonders through personalized, immersive journeys that leave a positive impact on both travelers and destinations.
              </p>
            </div>
          </div>
        </div>
      </div>

     

      {/* Testimonials Section */}
      <div className="bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">What Our Travelers Say</h2>
            <div className="w-32 h-1 bg-[#2B7775] mx-auto mb-8"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#D9F2F1] rounded-2xl p-8 shadow-lg">
              <p className="text-gray-700 text-lg italic mb-4">
                "Wanderlust made our trip to Italy unforgettable. Every detail was perfectly planned, from the vineyard tours to the local guides!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#2B7775] rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  A.S.
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Anna S.</p>
                  <p className="text-gray-600 text-sm">Adventure Seeker</p>
                </div>
              </div>
            </div>
            <div className="bg-[#D9F2F1] rounded-2xl p-8 shadow-lg">
              <p className="text-gray-700 text-lg italic mb-4">
                "The team at Wanderlust turned our dream safari into reality. Their expertise and care made all the difference."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#2B7775] rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  J.M.
                </div>
                <div>
                  <p className="font-semibold text-gray-800">James M.</p>
                  <p className="text-gray-600 text-sm">Wildlife Enthusiast</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-20" style={{ background: 'linear-gradient(135deg, #2B7775, #0F3938)' }}>
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Explore with Wanderlust?</h3>
          <p className="text-gray-100 text-lg md:text-xl mb-10 max-w-3xl mx-auto">
            Let us craft your next adventure, filled with breathtaking destinations and unforgettable moments. Start your journey today!
          </p>
          <button
            className="bg-white px-10 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center"
            style={{ color: '#2B7775' }}
          >
            Plan Your Adventure
            <ChevronRight className="w-6 h-6 ml-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;