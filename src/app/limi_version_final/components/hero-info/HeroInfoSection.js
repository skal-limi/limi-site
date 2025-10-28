"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroInfoSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const statsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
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

      // Animate stats with stagger
      gsap.fromTo(statsRef.current, 
        { opacity: 0, y: 40, scale: 0.8 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.6,
          delay: 0.6,
          stagger: 0.2,
          ease: "back.out(1.7)",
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

  const stats = [
    {
      value: "Too Many",
      label: "Apps & Devices: Everything stays fragmented."
    },
    {
      value: "Too Little", 
      label: "Intelligence: They follow commands but can't reason."
    },
    {
      value: "Too Invasive",
      label: "Cameras and screens compromise privacy."
    },
    {
      value: "Too Wasteful",
      label: "Ceilings and walls remain under-utilized infrastructure."
    }
  ];

  return (
    <section 
      id="hero-info"
      ref={sectionRef}
      className="relative min-h-[70vh] sm:min-h-[75vh] md:min-h-[80vh] text-gray-50 px-4 py-8 md:px-8 md:py-12 lg:px-8 xl:px-16 2xl:px-32 lg:py-16 flex items-center w-full overflow-hidden"
    >
      {/* Background Image - Optimized for mobile */}
      <Image
        src="/limi_assets/section2.jpg"
        alt="LIMI Technology Background"
        fill
        sizes="100vw"
        className="object-cover object-center"
        quality={80}
        priority={false}
      />
      {/* Dark overlay for text legibility */}
      <div 
        className="absolute inset-0 bg-black/40"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-start justify-center">
          {/* Heading */}
          <h2 
            ref={headingRef} 
            className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 text-white max-w-4xl" 
            style={{ 
              fontFamily: "var(--font-amenti), serif",
              fontSize: "clamp(1.75rem, 5vw, 3.5rem)",
              lineHeight: "clamp(1.1, 1.2, 1.3)"
            }}
          >
            Smart Isn't Smart Enough
          </h2>

          {/* Subheading/Description */}
          <div>
            <p 
              ref={descriptionRef} 
              className="max-w-3xl text-sm sm:text-base md:text-lg leading-relaxed text-[#d1d1d1] mb-4 sm:mb-4" 
              style={{ 
                fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                fontSize: "clamp(0.875rem, 2.5vw, 1.125rem)",
                lineHeight: "clamp(1.5, 1.7, 1.8)"
              }}
            >
              You've invested in technology, but it still feels fragmented and demanding. Your environment should anticipate your needs — not require constant management.
            </p>
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3 text-white">The Hidden Failures of Current Systems:</h3>
            </div>
          </div>

          {/* Stats Row */}
          <div className="w-full ">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                ref={el => statsRef.current[index] = el} 
                className="flex flex-col min-w-0 flex-1 sm:flex-none"
              >
                <div 
                  className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-bold text-white mb-1 sm:mb-2"
                  style={{
                    fontFamily: "var(--font-amenti), serif",
                    fontSize: "clamp(1.25rem, 3vw, 2rem)"
                  }}
                >
                  {stat.value}
                </div>
                <div 
                  className="text-xs sm:text-sm md:text-base text-[#bfbfbf] font-medium leading-snug w-full"
                  style={{
                    fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                    fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                    maxWidth: "100%"
                  }}
                >
                  {stat.label}
                </div>
                
              </div>
              
            ))}
          </div>
           <p className="text-white/80 mt-10 text-lg mb-8">Your environment shouldn't feel like a control panel — it should feel like an ally.</p>
           
        </div>
        </div>
      </div>
    </section>
  );
}
