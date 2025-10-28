"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ReimagineSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate main heading
      gsap.fromTo(headingRef.current, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate description
      gsap.fromTo(descriptionRef.current, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate cards
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(card, 
            { opacity: 0, y: 40 },
            { 
              opacity: 1, 
              y: 0, 
              duration: 0.8,
              delay: 0.6 + (index * 0.2),
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
                end: "bottom 30%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section 
      id="reimagine"
      ref={sectionRef}
      className="relative min-h-screen flex  w-full overflow-hidden pb-20 pt-24"
      style={{ backgroundColor: "#0E0E0D" }}
      aria-label="Replace or Upgrade in Seconds"
    >
      {/* Background Image with Person */}
      <Image
        src="/limiFinal/section1.jpg"
        alt="LIMI Ambient Intelligence Background"
        fill
        sizes="100vw"
        className="object-cover object-center"
        quality={85}
        priority={false}
      />
      
      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content Container */}
      <div className="relative z-10 w-full px-4 max-w-7xl mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-12">
          <h1 
            ref={headingRef}
            className="mb-6"
            style={{
              fontFamily: "var(--font-amenti), serif",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#FFFFFF"
            }}
          >
            Replace or Upgrade in Seconds. Always Private. Always Yours.
          </h1>

          {/* Subtext */}
          <p 
            ref={descriptionRef}
            className="mx-auto max-w-4xl"
            style={{
              fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
              fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              fontWeight: 400,
              lineHeight: "clamp(1.6, 1.7, 1.8)",
              color: "rgba(255,255,255,0.9)"
            }}
          >
            The Module Ecosystem
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Interchangeability Card */}
          <div 
            ref={addToRefs}
            className="group relative bg-gradient-to-br from-gray-800/40 to-gray-900/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 mb-6 mx-auto bg-gradient-to-br from-[#50C878]/20 to-[#50C878]/30 rounded-full">
              <div className="w-8 h-8 bg-gradient-to-br from-[#50C878] to-[#54BB74] rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
            </div>
            
            <h3 
              className="text-center mb-4"
              style={{
                fontFamily: "var(--font-amenti), serif",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#FFFFFF"
              }}
            >
              Interchangeability
            </h3>
            
            <p 
              className="text-center mb-4"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#FFFFFF"
              }}
            >
              Swap your hardware or AI module in under 10 seconds.
            </p>
            
            <p 
              className="text-center"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.875rem",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.8)"
              }}
            >
              Do it by voice — Switch to the latest Vision module — or with a single click.
            </p>
          </div>

          {/* Privacy First Card */}
          <div 
            ref={addToRefs}
            className="group relative bg-gradient-to-br from-gray-800/40 to-gray-900/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 mb-6 mx-auto bg-gradient-to-br from-gray-500/20 to-gray-600/30 rounded-full">
              <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            
            <h3 
              className="text-center mb-4"
              style={{
                fontFamily: "var(--font-amenti), serif",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#FFFFFF"
              }}
            >
              Privacy First
            </h3>
            
            <p 
              className="text-center mb-4"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#FFFFFF"
              }}
            >
              Process Locally. Connect Intentionally.
            </p>
            
            <p 
              className="text-center"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.875rem",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.8)"
              }}
            >
              Your environment processes data within its own hub. Cloud connectivity is optional — enabled only when you choose.
            </p>
          </div>

          {/* Control Freedom Card */}
          <div 
            ref={addToRefs}
            className="group relative bg-gradient-to-br from-gray-800/40 to-gray-900/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 mb-6 mx-auto bg-gradient-to-br from-gray-500/20 to-gray-600/30 rounded-full">
              <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-lg"></div>
              </div>
            </div>
            
            <h3 
              className="text-center mb-4"
              style={{
                fontFamily: "var(--font-amenti), serif",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#FFFFFF"
              }}
            >
              Control Freedom
            </h3>
            
            <p 
              className="text-center mb-4"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#FFFFFF"
              }}
            >
              Voice, gesture, or touch.
            </p>
            
            <p 
              className="text-center"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "0.875rem",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.8)"
              }}
            >
              However you prefer to interact, your space listens only when it should.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
