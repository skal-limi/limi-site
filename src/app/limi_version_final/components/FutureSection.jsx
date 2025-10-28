// app/limi_version_final/components/hero/FutureSection.jsx
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const FutureSection = () => {
  return (
    <section className="relative w-full h-[70vh] flex items-start justify-center pt-24 overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/limiFinal/earth-horizon-new-2.jpg"
          alt="Future Technology"
          fill
          className="object-cover"
          priority
        />
        {/* Bottom fade effect */}
        <div 
          className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 50%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 50%)',
          }}
        />
      </div>

      {/* Centered Content */}
     <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center justify-center h-full -mt-10">
  <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
    The future is already installing
  </h1>
  <p className="text-xl md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
    We're building the future of AI — and we can't wait for you to experience it.
  </p>
  <Link 
    href="/get-started" 
    className="inline-block bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors"
  >
    Get Started
  </Link>
</div>
    </section>
  );
};

export default FutureSection;