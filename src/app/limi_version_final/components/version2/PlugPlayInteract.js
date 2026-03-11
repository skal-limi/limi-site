"use client";

import React, { useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

const PlugPlayInteract = () => {
  const router = useRouter();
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
    <div
      className="w-full bg-white py-16 lg:pb-24 relative"
      // style={{ minHeight: '100vh', position: 'relative' }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 relative">
          <motion.h2
            ref={(el) => {
              if (el) headingTitleRef.current = el;
            }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mb-6 inline-block will-change-transform"
            style={{
              fontFamily: "var(--font-amenti), serif",
              transform: "translateZ(0)", // Forces hardware acceleration
            }}
            initial={{ y: -80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            Plug. Play. Interact.
          </motion.h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Step 01 */}
          <div className="text-center">
            <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
              <video autoPlay loop muted playsInline preload="auto" className="w-full h-full object-cover">
                <source src="/limiai/01_Compressed.m4v" type="video/mp4" />
                <source src="/limiai/step1.mp4" type="video/mp4" />
              </video>
            </div>
            <div>
              <span
                data-aos="zoom-in"
                className="text-lg font-semibold text-black/60 tracking-widest uppercase"
              >
                STEP 01
              </span>
            </div>
            <h3
              data-aos="zoom-in"
              className="text-2xl font-bold text-black mb-4"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Connect to Any Surface
            </h3>
          </div>

          {/* Step 02 */}
          <div className="text-center">
            <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
              <video autoPlay loop muted playsInline preload="auto" className="w-full h-full object-cover">
                <source src="/limiai/02_Compressed.m4v" type="video/mp4" />
                <source src="/limiai/step2.mp4" type="video/mp4" />
              </video>
            </div>
            <div>
              <span
                data-aos="zoom-in"
                className="text-lg font-semibold text-black/60 tracking-widest uppercase"
              >
                STEP 02
              </span>
            </div>
            <h3
              data-aos="zoom-in"
              className="text-2xl font-bold text-black mb-4"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Snap In What You Need
            </h3>
          </div>

          {/* Step 03 */}
          <div className="text-center">
            <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
              <video autoPlay loop muted playsInline preload="auto" className="w-full h-full object-cover">
                <source src="/limiai/03_step.mp4" type="video/mp4" />
              </video>
            </div>
            <div>
              <span
                data-aos="zoom-in"
                className="text-lg font-semibold text-black/60 tracking-widest uppercase"
              >
                STEP 03
              </span>
            </div>
            <h3
              data-aos="zoom-in"
              className="text-2xl font-bold text-black mb-4"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Your Space Comes Alive
            </h3>
          </div>
        </div>
      </div>

      {/* Bottom Right Configure Butn */}
      <div className="max-w-7xl mx-auto px-4 flex justify-end mt-18">
        <button
          onClick={() => router.push('/configurator')}
          className="px-4 py-1 bg-[#6B6C70] text-white cursor-pointer rounded text-xl font-medium shadow-md transition-all active:scale-95 hover:bg-[#7B7D81]"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Design Yours
        </button>
      </div>
    </div>
  );
};

export default PlugPlayInteract;
