// app/limi_version_final/components/FutureSection.jsx
"use client";

import React from 'react';
import Image from 'next/image';

const LightSection = () => {
  return (
    <section className="w-full  relative bg-white light-section-white">
       <div className="absolute bottom-4 right-4 w-[5rem] h-[5rem] md:w-[8rem] md:h-[8rem] lg:w-[10rem] lg:h-[10rem]">
  <Image
    src="/limiFinal/light-section-icon.png"
    alt=""
    width={240}
    height={240}
    className="object-contain w-full h-full"
  />
</div>
      <div className="mx-auto max-w-7xl px-4 h-full">

        <div className="flex flex-col lg:flex-row items-center h-full gap-20 py-20">
          {/* Left Side - Image */}
          <div className="w-full lg:w-[35%] h-[50vh] lg:h-[60vh] relative mb-10 lg:mb-0 lg:pr-10 pl-2 pb-2">
            <Image
              src="/limiFinal/light_section_image.png"
              alt="LIMI AI Platform"
              fill
              className="object-cover rounded-3xl"
              priority
            />
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-1/2 space-y-2">
            <h1 
            style={{ 
            fontFamily: "var(--font-amenti), serif",
           }} className="text-4xl sm:text-5xl text-center sm:text-left md:text-7xl font-bold text-gray-900">
              We're Not a Light
            </h1>
            <h1 
            style={{ 
            fontFamily: "var(--font-amenti), serif",
          
            }} className="text-4xl sm:text-5xl text-center sm:text-left md:text-7xl font-bold text-gray-900 mb-8">
              We're a Platform
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <p className="text-lg text-center sm:text-left md:text-xl text-gray-600 leading-relaxed">
                We began with light because every space already has one — and that's the perfect foundation for intelligence. But what we're building goes far beyond illumination.
              </p>
              
              <p className="text-lg text-center sm:text-left md:text-xl text-gray-600 leading-relaxed">
                LIMI AI is a platform that lets you install, upgrade, and orchestrate any form of ambient intelligence — from voice and sensing to full spatial awareness — using the same modular infrastructure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LightSection;