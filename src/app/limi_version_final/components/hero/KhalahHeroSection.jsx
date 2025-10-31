"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function KhalahHeroSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paragraph1Ref = useRef(null);
  const paragraph2Ref = useRef(null);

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

      // Animate first paragraph
      gsap.fromTo(paragraph1Ref.current, 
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

      // Animate second paragraph
      gsap.fromTo(paragraph2Ref.current, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: 0.6,
          ease: "power3.out",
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

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-screen bg-white flex items-center justify-center"
      style={{
        paddingTop: "160px",
        paddingBottom: "120px"
      }}
    >
      
      {/* Content container */}
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-20 xl:px-32 text-center lg:text-left">
        <h1 
          ref={headingRef} 
          className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-tight tracking-tight mb-8 sm:mb-12 text-gray-900"
          style={{ 
            fontFamily: "var(--font-amenti), serif",
            fontSize: "clamp(2.5rem, 8vw, 6rem)",
            lineHeight: "clamp(1.0, 1.1, 1.2)",
            letterSpacing: "-0.02em",
            maxWidth: "20ch"
          }}
        >
          Meet the Core of Your Space
        </h1>
        
        <p 
          ref={paragraph1Ref} 
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-800 mb-6 sm:mb-8"
          style={{ 
            fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
            fontSize: "clamp(1.125rem, 3vw, 1.875rem)",
            lineHeight: "clamp(1.4, 1.5, 1.6)",
            maxWidth: "clamp(25rem, 90vw, 60rem)"
          }}
        >
          The <span 
            className="font-bold relative"
            style={{
              background: "linear-gradient(135deg, #1a5f2b 0%, #2e7d32 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 20px rgba(46, 125, 50, 0.2)"
            }}
          >
            LIMI Hub
          </span> is a permanently installed AI engine that brings awareness, memory, and interactivity into your environment — operating quietly in the background of everything you do.
        </p>
        
        <p 
          ref={paragraph2Ref} 
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed mb-6 sm:mb-8 font-semibold text-gray-800"
          style={{ 
            fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
            fontSize: "clamp(1.125rem, 3vw, 1.875rem)",
            lineHeight: "clamp(1.4, 1.5, 1.6)",
            maxWidth: "clamp(25rem, 90vw, 60rem)"
          }}
        >
          We power Contextual Intelligence across every surface.
        </p>
        
        <p 
          className="mt-8 text-2xl sm:text-3xl md:text-4xl font-bold italic text-gray-800"
          style={{ 
            fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            lineHeight: "clamp(1.2, 1.3, 1.4)"
          }}
        >
          It's that simple.
        </p>
        
        {/* Emerald gradient divider line */}
        <div 
          className="mt-8 mx-auto lg:mx-0"
          style={{
            width: "clamp(120px, 30vw, 200px)",
            height: "2px",
            background: "linear-gradient(90deg, #1a5f2b, #2e7d32, transparent)",
            opacity: 0.9
          }}
        />
      </div>
    </section>
  );
}
