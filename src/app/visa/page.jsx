'use client'

import React, { useState } from 'react';
import Head from 'next/head';

const VisaPage = () => {
  const [selectedRange, setSelectedRange] = useState(null);

  // Expanded sample data for countries and their visa types
  const countries = [
    { name: 'Australia', visas: ['Tourist Visa', 'Business Visa', 'Student Visa', 'Work Visa', 'Transit Visa'] },
    { name: 'Brazil', visas: ['eVisa', 'Work Visa', 'Tourist Visa', 'Investor Visa'] },
    { name: 'Canada', visas: ['Visitor Visa', 'Study Permit', 'Work Permit', 'Permanent Resident Visa'] },
    { name: 'Denmark', visas: ['Schengen Visa', 'Residence Permit', 'Family Reunification Visa'] },
    { name: 'Egypt', visas: ['Tourist Visa', 'Business Visa', 'eVisa', 'Transit Visa'] },
    { name: 'France', visas: ['Schengen Visa', 'Long-Stay Visa', 'Work Visa', 'Student Visa'] },
    { name: 'Germany', visas: ['Schengen Visa', 'Job Seeker Visa', 'EU Blue Card', 'Family Reunion Visa'] },
    { name: 'Hungary', visas: ['Schengen Visa', 'Residence Permit', 'Work Permit', 'Student Visa'] },
    { name: 'India', visas: ['e-Tourist Visa', 'Business Visa', 'Student Visa', 'Medical Visa', 'Conference Visa'] },
    { name: 'Japan', visas: ['Temporary Visitor Visa', 'Working Visa', 'Student Visa', 'Spouse Visa'] },
    { name: 'Kenya', visas: ['eVisa', 'Transit Visa', 'Work Visa', 'East Africa Tourist Visa'] },
    { name: 'Mexico', visas: ['Tourist Visa', 'Temporary Resident Visa', 'Permanent Resident Visa'] },
    { name: 'Netherlands', visas: ['Schengen Visa', 'MVV', 'Work Visa', 'Student Visa'] },
    { name: 'New Zealand', visas: ['Visitor Visa', 'Work Visa', 'Student Visa', 'Resident Visa'] },
    { name: 'Oman', visas: ['eVisa', 'Sponsor Visa', 'Tourist Visa', 'Business Visa'] },
    { name: 'Portugal', visas: ['Schengen Visa', 'Golden Visa', 'D7 Visa', 'Work Visa'] },
    { name: 'Qatar', visas: ['Visa on Arrival', 'Work Visa', 'Family Visit Visa', 'Tourist Visa'] },
    { name: 'Russia', visas: ['eVisa', 'Business Visa', 'Tourist Visa', 'Work Visa'] },
    { name: 'Spain', visas: ['Schengen Visa', 'Student Visa', 'Work Visa', 'Golden Visa'] },
    { name: 'Thailand', visas: ['Tourist Visa', 'Non-Immigrant Visa', 'Retirement Visa', 'Work Permit'] },
    { name: 'United Kingdom', visas: ['Standard Visitor Visa', 'Tier 4 Student Visa', 'Skilled Worker Visa', 'Family Visa'] },
    { name: 'United States', visas: ['B1/B2 Visa', 'F1 Student Visa', 'H1B Work Visa', 'O1 Visa', 'Green Card'] },
    { name: 'Vietnam', visas: ['eVisa', 'Visa on Arrival', 'Tourist Visa', 'Business Visa'] },
    { name: 'Zimbabwe', visas: ['eVisa', 'Business Visa', 'Tourist Visa', 'Work Permit'] },
    { name: 'South Africa', visas: ['Tourist Visa', 'Business Visa', 'Work Visa', 'Study Visa'] },
    { name: 'Italy', visas: ['Schengen Visa', 'Work Visa', 'Study Visa', 'Elective Residence Visa'] },
  ];

  const ranges = [
    { label: 'A-G', start: 'A', end: 'G' },
    { label: 'H-M', start: 'H', end: 'M' },
    { label: 'N-S', start: 'N', end: 'S' },
    { label: 'T-Z', start: 'T', end: 'Z' },
  ];

  const handleRangeClick = (range) => {
    setSelectedRange(range);
  };

  const filteredCountries = selectedRange
    ? countries.filter(country => {
        const firstLetter = country.name[0].toUpperCase();
        return firstLetter >= selectedRange.start && firstLetter <= selectedRange.end;
      })
    : [];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-16 transition-all duration-500 ease-in-out">
      <Head>
        <title>Visa Information | Fly with AR²</title>
        <meta name="description" content="Explore detailed visa and eVisa information, application processes, and country-specific visa types with Fly with AR²." />
      </Head>

      {/* Company Name */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-[#2a9d8f] mb-12 animate-fadeIn hover:text-[#264653] transition-colors duration-300">
        Fly with AR²
      </h1>

      {/* Main Content Container */}
      <div className="max-w-5xl w-full px-6">
        {/* Visa Overview */}
        <section className="mb-12 bg-gray-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-4xl font-bold text-[#2a9d8f] mb-6 animate-slideIn">What is a Visa?</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            A visa is an official document or permission issued by a country's government, allowing foreign citizens to enter, stay temporarily, or engage in specific activities such as tourism, business, study, or work. It is typically a stamp or sticker affixed to the passport and may have varying durations and conditions depending on the purpose of travel.
          </p>
        </section>

        {/* eVisa Overview */}
        <section className="mb-12 bg-gray-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-4xl font-bold text-[#2a9d8f] mb-6 animate-slideIn">What is an eVisa?</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            An eVisa, or electronic visa, is a digital visa issued by a country's government, enabling travelers to apply online without the need to visit an embassy or consulate. It is conveniently delivered via email, linked to the traveler's passport for entry, and often processed faster than traditional visas, making it ideal for short-notice travel.
          </p>
        </section>

        {/* Visa Process */}
        <section className="mb-12 bg-gray-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-4xl font-bold text-[#2a9d8f] mb-6 animate-slideIn">Visa Application Process</h2>
          <ol className="list-decimal list-inside text-lg text-gray-700 space-y-4">
            <li className="hover:text-[#264653] transition-colors duration-300">Fill out the application form (online or offline).</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Collect required documents (passport, photos, invitation letter, financial proof, etc.).</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Pay the visa fees through approved payment methods.</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Attend an interview or biometric session (if required by the embassy).</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Submit the application and wait for processing (may take weeks).</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Receive the visa (via courier or collect from the embassy).</li>
          </ol>
        </section>

        {/* eVisa Process */}
        <section className="mb-12 bg-gray-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-4xl font-bold text-[#2a9d8f] mb-6 animate-slideIn">eVisa Application Process</h2>
          <ol className="list-decimal list-inside text-lg text-gray-700 space-y-4">
            <li className="hover:text-[#264653] transition-colors duration-300">Visit the official eVisa portal of the destination country.</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Complete the online application form with personal and travel details.</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Upload required documents (e.g., passport scan, photo, travel itinerary).</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Pay the eVisa fee online using a credit/debit card or digital wallet.</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Submit the application and receive a confirmation email.</li>
            <li className="hover:text-[#264653] transition-colors duration-300">Download the approved eVisa (sent via email) and print it if required for entry.</li>
          </ol>
        </section>

        {/* Types of Visas */}
        <section className="mb-12 bg-gray-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-4xl font-bold text-[#2a9d8f] mb-6 animate-slideIn">Types of Visas</h2>
          <ul className="list-disc list-inside text-lg text-gray-700 space-y-4">
            <li className="hover:text-[#264653] transition-colors duration-300"><strong>Tourist Visa:</strong> For travel, sightseeing, and leisure activities.</li>
            <li className="hover:text-[#264653] transition-colors duration-300"><strong>Business Visa:</strong> For meetings, conferences, or trade purposes.</li>
            <li className="hover:text-[#264653] transition-colors duration-300"><strong>Student Visa:</strong> For enrolling in educational institutions abroad.</li>
            <li className="hover:text-[#264653] transition-colors duration-300"><strong>Work Visa:</strong> For professional employment or job opportunities.</li>
            <li className="hover:text-[#264653] transition-colors duration-300"><strong>Transit Visa:</strong> For short stopovers while traveling to another destination.</li>
            <li className="hover:text-[#264653] transition-colors duration-300"><strong>Immigrant Visa:</strong> For those seeking permanent residency or citizenship.</li>
            <li className="hover:text-[#264653] transition-colors duration-300"><strong>eVisa:</strong> Electronic visa applied for and issued online for convenience.</li>
            <li className="hover:text-[#264653] transition-colors duration-300"><strong>Family Visa:</strong> For joining or reuniting with family members abroad.</li>
          </ul>
        </section>

        {/* Country Visa Selector */}
        <section className="mb-12 bg-gray-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-4xl font-bold text-[#2a9d8f] mb-6 animate-slideIn">Country-Wise Visa Information</h2>
          <div className="flex justify-center space-x-4 mb-8">
            {ranges.map((range) => (
              <button
                key={range.label}
                onClick={() => handleRangeClick(range)}
                className={`px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-110 hover:bg-[#2a9d8f] hover:text-white ${
                  selectedRange?.label === range.label
                    ? 'bg-[#264653] text-white shadow-md'
                    : 'bg-gray-200 text-[#2a9d8f]'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
          {selectedRange && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
              <div>
                <h3 className="text-2xl font-semibold text-[#2a9d8f] mb-4">Country</h3>
                {filteredCountries.map((country) => (
                  <p key={country.name} className="text-gray-700 py-2 text-lg text-left hover:text-[#264653] transition-colors duration-300">{country.name}</p>
                ))}
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-[#2a9d8f] mb-4">Available Visas</h3>
                {filteredCountries.map((country) => (
                  <p key={country.name} className="text-gray-700 py-2 text-lg text-left hover:text-[#264653] transition-colors duration-300">{country.visas.join(', ')}</p>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-in-out;
        }
        .animate-slideIn {
          animation: slideIn 1s ease-in-out;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default VisaPage;