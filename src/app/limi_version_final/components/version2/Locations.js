"use client";

import React from 'react';
import Image from 'next/image';

const Locations = () => {
  const locations = [
    {
      country: "United Kingdom",
      address: "123 Tech Park, London, UK"
    },
    {
      country: "Dubai",
      address: "Dubai Internet City, Dubai, UAE"
    },
    {
      country: "China",
      address: "Shenzhen Hi-Tech Park, China"
    }
  ];

  return (
    <div className="w-full bg-white p-8 min-h-[70vh] flex items-center">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto flex flex-col md:flex-row h-full">
        {/* Left Content */}
        <div className="w-full bg-[#E2E3E3] p-8 md:w-1/2 space-y-8 flex flex-col justify-center">
          <div className="mb-8">
            <Image 
              src="/logo/logo-full-black.svg" 
              alt="LIMI Logo" 
              width={150} 
              height={50} 
            />
          </div>
          
          <div className="space-y-8">
            {locations.map((location, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="mt-1">
                  <svg 
                    className="w-6 h-6 text-gray-400" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" 
                    />
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" 
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xl text-black font-medium">{location.country}</p>
                  {/* <p className="text-black font-medium">{location.address}</p> */}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 flex items-center">
          <div className="relative w-full h-full min-h-96 overflow-hidden">
            <Image
              src="/version2/section_9.webp"
              alt="Our Global Locations"
              fill
              loading="eager"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Locations;
