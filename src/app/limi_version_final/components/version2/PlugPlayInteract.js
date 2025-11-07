"use client";

import React, { useRef, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const PlugPlayInteract = () => {
  const headingTitleRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 100,
    });
  }, []);

  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 relative">
          <h2
            ref={el => { if (el) headingTitleRef.current = el; }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mb-6 inline-block will-change-transform"
            style={{
              fontFamily: "var(--font-amenti), serif",
              transform: 'translateZ(0)' // Forces hardware acceleration
            }}
          >
            Plug. Play. Interact.
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Step 01 */}
          <div className="text-center">
            <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/limiai/01_Compressed.m4v" type="video/mp4" />
                <source src="/limiai/step1.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="mb-2">
              <span
                data-aos="zoom-in"
                className="text-sm font-semibold text-black/60 tracking-widest uppercase"
              >
                STEP 01
              </span>
            </div>
            <h3
              data-aos="zoom-in"
              className="text-2xl font-bold text-black mb-4"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Plug into Power
            </h3>
            <p
              data-aos="zoom-in"
              className="text-black/80 leading-relaxed"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Mount the intelligent base unit to your ceiling. Zero-config
              installation with built-in power management.
            </p>
          </div>

          {/* Step 02 */}
          <div className="text-center">
            <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/limiai/02_Compressed.m4v" type="video/mp4" />
                <source src="/limiai/step2.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="mb-2">
              <span
                data-aos="zoom-in"
                className="text-sm font-semibold text-black/60 tracking-widest uppercase"
              >
                STEP 02
              </span>
            </div>
            <h3
              data-aos="zoom-in"
              className="text-2xl font-bold text-black mb-4"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Snap in the Module
            </h3>
            <p
              data-aos="zoom-in"
              className="text-black/80 leading-relaxed"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Choose your module — light, sense, interact or vision — and
              click it into place.
            </p>
          </div>

          {/* Step 03 */}
          <div className="text-center">
            <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/limiai/03_step.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="mb-2">
              <span
                data-aos="zoom-in"
                className="text-sm font-semibold text-black/60 tracking-widest uppercase"
              >
                STEP 03
              </span>
            </div>
            <h3
              data-aos="zoom-in"
              className="text-2xl font-bold text-black mb-4"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              The Ambient AI Activates
            </h3>
            <p
              data-aos="zoom-in"
              className="text-black/80 leading-relaxed"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Your space comes to life with ambient intelligence that learns
              and adapts to you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlugPlayInteract;
