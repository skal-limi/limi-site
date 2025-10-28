"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BentoFeaturesSection = () => {
  const sectionRef = useRef(null);
  const tilesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate all bento tiles with staggered effect
      gsap.fromTo(tilesRef.current, 
        { 
          opacity: 0, 
          y: 60, 
          scale: 0.8,
          rotateX: 15
        },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          rotateX: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: {
            amount: 1.2,
            from: "center",
            grid: "auto"
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Helper function to add refs to tiles
  const addToRefs = (el) => {
    if (el && !tilesRef.current.includes(el)) {
      tilesRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="min-h-screen bg-[#0E0E0E] flex items-center justify-center px-4 py-8 md:px-8 md:py-12 lg:px-32 lg:py-16">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* Column 2 - Show first on mobile */}
        <div className="grid gap-4 lg:h-full order-1 md:order-2 lg:order-2">
          {/* Daily environment with toggle */}
          <div ref={addToRefs} className="bg-[#222222] rounded-xl p-4 relative overflow-hidden border border-white/10 h-16 w-full lg:mx-auto">
            <div className="flex justify-between items-center h-full">
              <h3 
                className="text-white text-sm sm:text-lg font-bold"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                Environmental Awareness
              </h3>
              <div className="w-10 h-5 bg-[#54BA73] rounded-full flex items-center justify-end px-1">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* Hero watch tile */}
          <div ref={addToRefs} className="aspect-[4.8/5] lg:aspect-[4.8/5] rounded-xl relative overflow-hidden flex items-center justify-center lg:flex-1" style={{ background: 'linear-gradient(to bottom, #191B1C, #747D82)' }}>
            <Image 
              src="/limiFinal/base_new.png" 
              alt="LIMI Base Device" 
              width={400}
              height={400}
              sizes="(max-width: 768px) 300px, 400px"
              className="w-full h-full object-contain scale-[1.2]"
              loading="lazy"
              quality={80}
            />
          </div>
          
          {/* Designed for ADHD */}
          <div ref={addToRefs} className="bg-[#222222] rounded-xl p-4 relative overflow-hidden border border-white/10 h-16 w-full lg:mx-auto">
            <div className="flex items-center h-full">
              <h3 
                className="text-white text-sm sm:text-lg font-bold"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                Personalized Intelligence
              </h3>
            </div>
          </div>
        </div>

        {/* Column 1 */}
        <div className="grid gap-4 order-2 md:order-1 lg:order-1">
          {/* Row 1: Two small tiles */}
          <div className="grid grid-cols-2 gap-4">
            {/* Interchangeable band */}
            <div ref={addToRefs} className="bg-[#222222] text-center rounded-xl p-3 md:p-4 aspect-square relative overflow-hidden border border-white/10 flex items-center justify-center">
              <h3 
                className="text-white text-xs md:text-lg font-bold"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                Interchangeable <br/> Modules
              </h3>
            </div>
            {/* Discrete Feedback */}
            <div ref={addToRefs} className="bg-[#222222] rounded-xl p-3 md:p-4 aspect-square relative overflow-hidden border border-white/10 flex items-center justify-center">
              <h3 
                className="text-white text-xs md:text-lg font-bold text-center"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                Discrete <br/> Feedback
              </h3>
            </div>
          </div>
          
          {/* Row 2: Wide LIMI Base tile */}
          <div ref={addToRefs} className="bg-[#222222] rounded-xl p-3 md:p-4 aspect-[12/5] relative overflow-hidden border border-white/10 flex flex-col justify-center">
            <h3 
              className="text-white text-xs md:text-lg font-bold mb-2"
              style={{ fontFamily: "var(--font-amenti), serif" }}
            >
              LIMI Base (Main Device)
            </h3>
            <p 
              className="text-white/80 text-xs leading-relaxed"
              style={{ fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" }}
            >
              The architectural AI hub that powers your entire space, modular, connected, and always aware.
            </p>
          </div>
          
          {/* Row 3: Two small tiles */}
          <div className="grid grid-cols-2 gap-4">
            {/* LED Strip */}
            <div ref={addToRefs} className="bg-[#222222] rounded-xl aspect-square relative overflow-hidden border border-white/10 flex items-start justify-center">
              <img 
                src="/limiFinal/pendant.png" 
                alt="LED Strip Pendant" 
                className="w-4/5 h-4/5 object-contain"
              />
            </div>
            {/* App */}
            <div ref={addToRefs} className="bg-[#222222] rounded-xl p-3 md:p-4 pb-0 md:pb-0 aspect-square relative overflow-hidden border border-white/10 flex flex-col items-center justify-between">
              <h3 
                className="text-white text-xs md:text-lg font-bold text-center"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                App
              </h3>
              <img 
                src="/limiFinal/iosappnew.png" 
                alt="iPhone App Interface" 
                className="w-full h-32 md:h-36 object-contain px-2"
                style={{ maxWidth: '100%' }}
              />
            </div>
          </div>
        </div>

        {/* Column 3 */}
        <div className="grid gap-4 order-3 md:order-3 lg:order-3">
          {/* Row 1: Two small tiles */}
          <div className="grid grid-cols-2 gap-4">
            {/* Bluetooth */}
            <div ref={addToRefs} className="bg-[#222222] rounded-xl p-3 md:p-4 aspect-square relative overflow-hidden border border-white/10 flex flex-col justify-between">
              <h3 
                className="text-white text-xs md:text-lg font-bold text-center"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                Bluetooth Connectivity
              </h3>
              {/* Bluetooth Icon */}
              <div className="flex justify-center">
                <img 
                  src="/limiFinal/bluetooth.png" 
                  alt="Bluetooth broadcast" 
                  className="w-48 h-30 object-contain"
                />
              </div>
            </div>
            {/* Knob */}
            <div ref={addToRefs} className="bg-[#222222] rounded-xl p-3 md:p-4 aspect-square relative overflow-hidden border border-white/10">
              <img 
                src="/limiFinal/ai-app-store.png" 
                alt="Lighting iOS App Interface" 
                className="w-36 h-28 md:w-44 md:h-30 object-contain absolute top-0 left-1/2 transform -translate-x-1/2"
              />
              <h3 
                className="text-white text-xs md:text-lg font-bold absolute bottom-3 md:bottom-4 left-3 md:left-4"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
              AI App Integration
              </h3>
            </div>
          </div>
          
          {/* Row 2: Wide compact tile */}
          <div ref={addToRefs} className="bg-[#222222] rounded-xl p-3 md:p-4 aspect-[12/5] relative overflow-hidden border border-white/10">
            <img 
              src="/limiFinal/voiceimage.png" 
              alt="Voice Control Interface" 
              className="absolute top-0 right-4 h-2/3 w-auto object-contain ml-3 md:ml-4"
            />
            <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4">
              <h3 
                className="text-white text-xs md:text-lg font-bold mb-1"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                Voice Control
              </h3>
              <p 
                className="text-white/70 text-xs"
                style={{ fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" }}
              >
                Whisper a command, and your space quietly comes to life.
              </p>
            </div>
          </div>
          
          {/* Row 3: Two small tiles */}
          <div className="grid grid-cols-2 gap-4">
            {/* Charging base */}
            <div ref={addToRefs} className="bg-[#222222] rounded-xl p-3 md:p-4 aspect-square relative overflow-hidden border border-white/10 flex flex-col justify-between">
              <div className="flex justify-center">
                <img 
                  src="/limiFinal/wifi.png" 
                  alt="WiFi Connectivity" 
                  className="w-48 h-30 object-contain"
                />
              </div>
              <h3 
                className="text-white text-xs md:text-lg font-bold text-center"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                Wifi Connectivity
              </h3>
            </div>
            {/* Timer */}
            <div ref={addToRefs} className="bg-[#222222] rounded-xl p-3 md:p-4 aspect-square relative overflow-hidden border border-white/10 flex items-center justify-center">
              <h3 
                className="text-white text-xs md:text-lg font-bold text-center"
                style={{ fontFamily: "var(--font-amenti), serif" }}
              >
                Continuous Power
              </h3>
            </div>
          </div>
        </div> 
        
      </div>
    </section>
  );
};

export default BentoFeaturesSection;
