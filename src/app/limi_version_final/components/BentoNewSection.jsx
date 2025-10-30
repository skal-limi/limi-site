// src/app/limi_version_final/components/bento/BentoNewSection.jsx
'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { Player } from '@lottiefiles/react-lottie-player';

const BentoNewSection = () => {
  return (
    <section className="bg-black text-white pt-20 pb-20 ">
      {/* Header Part */}
      <div className="px-6 sm:px-12 lg:px-20 xl:px-32 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Column - Heading */}
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight mb-6"
              style={{ fontFamily: 'var(--font-amenti, Arial, sans-serif)' }}>
              Features designed with <br /> your spaces in mind
            </h2>

          </div>

          {/* Right Column - Subtext */}
          <div className='max-w-lg'>
            <p className="text-gray-400 text-lg md:text-xl"
              style={{ fontFamily: 'Poppins, sans-serif' }}>
              LIMI turns every space into a living system — sensing, understanding, and responding to your needs before you speak.
            </p>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="px-6 sm:px-12 lg:px-20 xl:px-32">
        {/* First Row - 2 equal columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Card 1 */}
          <div className="bg-[#111111] rounded-2xl p-8 hover:bg-[#1a1a1a] transition-colors duration-300 flex flex-col h-full">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-3">Personalized Intelligence</h3>
              <p className="text-gray-400">Your space anticipates tasks, reminders, wellbeing, and routines — so you stay focused on what matters.</p>
            </div>
            <div className="relative h-48 -mx-8 -mb-8 mt-6">
              <Image
                src="/bentonew/chat-image.png"
                alt="Personalized Intelligence"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#111111] rounded-2xl p-8 hover:bg-[#1a1a1a] transition-colors duration-300 flex flex-col h-full">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-3">Seamless Controlling</h3>
              <p className="text-gray-400">Effortlessly manage lighting, sound, comfort, and more — all from one interface, or no interface at all.</p>
            </div>
            <div className="relative h-48 -mx-8 -mb-8 mt-6">
              <Image
                src="/bentonew/light-control.png"
                alt="Seamless Controlling"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        {/* Second Row - 3 equal columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 3 */}
          <div className="bg-[#111111] rounded-2xl p-6 hover:bg-[#1a1a1a] transition-all duration-300 overflow-hidden group h-full flex flex-col">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Interactive Ambient Intelligence</h3>
              <p className="text-gray-400 text-sm mb-4">Your space now listens, learns, and responds — using sensing, memory, and AI to assist you naturally.</p>
            </div>
            <div className="relative w-full h-56 rounded-lg overflow-hidden">
              <img
                src="/bentonew/Comp-01.gif"
                alt="animation"
                className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-[#111111] rounded-2xl p-6 hover:bg-[#1a1a1a] transition-all duration-300 overflow-hidden group h-full flex flex-col">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">AI That Evolves With You</h3>
              <p className="text-gray-400 text-sm mb-4">LIMI learns your patterns and connects with your favorite tools — growing smarter every day.</p>
            </div>
            <div className="relative w-full h-56 rounded-lg overflow-hidden">
              <img
                src="/bentonew/img-4.png"
                alt="AI Evolution"
                className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Card 5 */}
          <div className="bg-[#111111] rounded-2xl p-6 hover:bg-[#1a1a1a] transition-all duration-300 overflow-hidden group h-full flex flex-col">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Sensing & Context Awareness</h3>
              <p className="text-gray-400 text-sm mb-4">Your environment understands presence, motion, activity, and routines — creating spaces that respond naturally and proactively.</p>
            </div>
            <div className="relative w-full h-56 rounded-lg overflow-hidden">
              <img
                src="/bentonew/img-5.png"
                alt="Context Awareness"
                className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoNewSection;