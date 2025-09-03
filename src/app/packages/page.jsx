'use client'

import React, { useState, useEffect } from 'react';
import Head from 'next/head';

const PackagesPage = () => {
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const dummyPackages = [
      {
        id: 1,
        name: 'Delhi to Rishikesh Adventure',
        description: 'Experience the thrill of river rafting and yoga in the holy city of Rishikesh. This package offers a perfect blend of adventure and spirituality amidst the scenic Himalayan foothills.',
        duration: '3 Days / 2 Nights',
        price: '₹15,000',
        highlights: ['River Rafting', 'Yoga Sessions', 'Ganga Aarti', 'Trekking'],
        itinerary: [
          'Day 1: Departure from Delhi, arrive in Rishikesh, check-in and evening Ganga Aarti.',
          'Day 2: River rafting and adventure activities, yoga session.',
          'Day 3: Trekking, sightseeing, return to Delhi.'
        ],
        images: [
          'https://images.unsplash.com/photo-1596462502278-85e4a1e95991?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1600585154526-990d71c4e1f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1600585154276-05d68adbb219?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'
        ]
      },
      {
        id: 2,
        name: 'Taj Mahal Tour from Delhi',
        description: 'Witness the eternal beauty of the Taj Mahal and explore Agra\'s historical sites. A UNESCO World Heritage site, this tour captures the essence of Mughal architecture and romance.',
        duration: '1 Day',
        price: '₹5,000',
        highlights: ['Taj Mahal Visit', 'Agra Fort', 'Local Cuisine', 'Guided Tour'],
        itinerary: [
          'Early morning departure from Delhi.',
          'Visit Taj Mahal and Agra Fort.',
          'Lunch and shopping, return by evening.'
        ],
        images: [
          'https://images.unsplash.com/photo-1564518563929-b9432e7e5f78?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1564518563928-b9432e7e5f77?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1564518563927-b9432e7e5f76?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1564518563926-b9432e7e5f75?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'
        ]
      },
      {
        id: 3,
        name: 'Jaipur Golden Triangle',
        description: 'Explore the royal heritage of Jaipur, part of the Golden Triangle tour. Discover palaces, forts, and vibrant markets in the Pink City.',
        duration: '4 Days / 3 Nights',
        price: '₹20,000',
        highlights: ['Amber Fort', 'City Palace', 'Hawa Mahal', 'Elephant Ride'],
        itinerary: [
          'Day 1: Arrive in Jaipur, visit City Palace.',
          'Day 2: Amber Fort and elephant ride.',
          'Day 3: Hawa Mahal and local markets.',
          'Day 4: Departure.'
        ],
        images: [
          'https://images.unsplash.com/photo-1597178981662-96e0a8b1a2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1597178981663-96e0a8b1a2b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1597178981664-96e0a8b1a2b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1597178981665-96e0a8b1a2b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'
        ]
      },
      {
        id: 4,
        name: 'Goa Beach Vacation',
        description: 'Relax on the sunny beaches of Goa with water sports and nightlife. Enjoy pristine sands, Portuguese heritage, and vibrant parties.',
        duration: '5 Days / 4 Nights',
        price: '₹25,000',
        highlights: ['Beach Hopping', 'Water Sports', 'Nightlife', 'Seafood'],
        itinerary: [
          'Day 1: Arrival and beach relaxation.',
          'Day 2: Water sports at Baga Beach.',
          'Day 3: Explore Old Goa churches.',
          'Day 4: Nightlife and parties.',
          'Day 5: Departure.'
        ],
        images: [
          'https://images.unsplash.com/photo-1504280390367-361c6de0f223?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1504280390368-361c6de0f224?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1504280390369-361c6de0f225?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1504280390370-361c6de0f226?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'
        ]
      },
      {
        id: 5,
        name: 'Kerala Backwaters',
        description: 'Cruise through the serene backwaters of Kerala on a houseboat. Experience lush greenery, traditional cuisine, and relaxing Ayurvedic treatments.',
        duration: '4 Days / 3 Nights',
        price: '₹18,000',
        highlights: ['Houseboat Stay', 'Ayurveda Massage', 'Backwater Cruise', 'Local Cuisine'],
        itinerary: [
          'Day 1: Arrive in Kochi, transfer to Alleppey.',
          'Day 2: Houseboat cruise.',
          'Day 3: Ayurveda session and village tour.',
          'Day 4: Departure.'
        ],
        images: [
          'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1501785888042-af3ef285b471?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1501785888043-af3ef285b472?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
          'https://images.unsplash.com/photo-1501785888044-af3ef285b473?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'
        ]
      },
    ];
    setPackages(dummyPackages);
  }, []);

  const openDetails = (pkg) => {
    setSelectedPackage(pkg);
    setCurrentImageIndex(0);
  };

  const closeDetails = () => {
    setSelectedPackage(null);
  };

  const handleBookNow = (pkg) => {
    alert(`Booking initiated for ${pkg.name}! Please contact us for further details.`);
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % selectedPackage.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + selectedPackage.images.length) % selectedPackage.images.length);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-18 transition-all duration-500 ease-in-out">
      <Head>
        <title>Packages | Fly with AR²</title>
        <meta name="description" content="Explore our premium tour packages to iconic destinations with Fly with AR². Professional guidance and seamless experiences await." />
      </Head>

      {/* Company Name */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-[#2a9d8f] mb-12 animate-fadeInDown hover:text-[#264653] transition-colors duration-300">
        Let's travel with Fly with AR² 
      </h1>

      {selectedPackage ? (
        // Detail View with Image Slider
        <div className="max-w-4xl w-full px-6 bg-gray-50 rounded-2xl shadow-2xl p-8 animate-slideUp">
          <button
            onClick={closeDetails}
            className="mb-6 px-4 py-2 bg-gray-200 text-[#2a9d8f] rounded-full hover:bg-gray-300 transition-all duration-300"
          >
            ← Back to Packages
          </button>
          <h2 className="text-4xl font-bold text-[#2a9d8f] mb-6 animate-bounceOnce">{selectedPackage.name}</h2>
          <p className="text-xl text-gray-700 mb-6 leading-relaxed">{selectedPackage.description}</p>
          <div className="relative mb-6">
            <img
              src={selectedPackage.images[currentImageIndex]}
              alt={`${selectedPackage.name} Image ${currentImageIndex + 1}`}
              className="w-full h-96 object-cover rounded-lg shadow-md transition-opacity duration-500"
              loading="lazy"
            />
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600 transition-all duration-300"
            >
              ←
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600 transition-all duration-300"
            >
              →
            </button>
            <p className="text-center mt-2 text-gray-600">
              {currentImageIndex + 1} / {selectedPackage.images.length}
            </p>
          </div>
          <p className="text-lg text-gray-600 mb-2">Duration: {selectedPackage.duration}</p>
          <p className="text-lg text-gray-600 mb-6">Price: {selectedPackage.price} (All-inclusive)</p>
          <h4 className="text-2xl font-semibold text-[#2a9d8f] mb-4 animate-pulseSlow">Highlights</h4>
          <ul className="list-disc list-inside text-lg text-gray-700 mb-6 space-y-2">
            {selectedPackage.highlights.map((hl, idx) => (
              <li key={idx} className="hover:text-[#264653] transition-colors duration-300">{hl}</li>
            ))}
          </ul>
          <h4 className="text-2xl font-semibold text-[#2a9d8f] mb-4 animate-pulseSlow">Detailed Itinerary</h4>
          <ol className="list-decimal list-inside text-lg text-gray-700 space-y-4">
            {selectedPackage.itinerary.map((day, idx) => (
              <li key={idx} className="hover:text-[#264653] transition-colors duration-300">{day}</li>
            ))}
          </ol>
          <button
            onClick={() => handleBookNow(selectedPackage)}
            className="mt-8 px-8 py-4 bg-[#2a9d8f] text-white rounded-full hover:bg-[#264653] hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-bounceSlow text-lg font-semibold"
          >
            Book Now
          </button>
        </div>
      ) : (
        // Packages Grid View
        <div className="max-w-6xl w-full px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl shadow-xl p-6 cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-500 min-h-[500px] flex flex-col justify-between"
              onClick={() => openDetails(pkg)}
            >
              <div className="h-64 overflow-hidden rounded-t-xl mb-4">
                <img
                  src={pkg.images[0]}
                  alt={pkg.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </div>
              <h3 className="text-2xl font-bold text-[#2a9d8f] mb-2">{pkg.name}</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">{pkg.description}</p>
              <p className="text-gray-600 mb-2">Duration: {pkg.duration}</p>
              <p className="text-gray-600 mb-4">Price: {pkg.price}</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleBookNow(pkg);
                }}
                className="px-6 py-3 bg-[#2a9d8f] text-white rounded-full hover:bg-[#264653] hover:shadow-lg transition-all duration-300 transform hover:scale-105 animate-bounceSlow"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounceOnce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulseSlow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        @keyframes pulseOnce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-fadeInDown { animation: fadeInDown 0.8s ease-in-out; }
        .animate-slideUp { animation: slideUp 0.8s ease-in-out; }
        .animate-bounceOnce { animation: bounceOnce 1s ease-in-out; }
        .animate-pulseSlow { animation: pulseSlow 3s infinite; }
        .animate-pulseOnce { animation: pulseOnce 1.5s ease-in-out; }
        .animate-bounceSlow { animation: bounceSlow 2s infinite; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default PackagesPage;