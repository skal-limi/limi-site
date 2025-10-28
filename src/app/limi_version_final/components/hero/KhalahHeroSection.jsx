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
      className="relative min-h-screen text-white px-6 md:px-12 lg:px-20 xl:px-32 flex items-center justify-center"
      style={{
        paddingTop: "160px",
        paddingBottom: "120px"
      }}
    >
      {/* Background Image - Optimized for mobile */}
      <Image
        src="/limiFinal/section-1.png"
        alt="LIMI Hub Environment Background"
        fill
        sizes="100vw"
        className="object-cover object-center"
        quality={85}
        priority={false}
      />
      {/* Overlay with Charleston Green gradient for text legibility */}
      <div 
        className="absolute inset-0" 
        style={{
          background: "linear-gradient(135deg, rgba(42, 54, 59, 0.7) 0%, rgba(0, 0, 0, 0.6) 50%, rgba(42, 54, 59, 0.8) 100%)"
        }}
      />
      
      {/* Content container */}
      <div className="relative z-10 w-full max-w-7xl px-4 mx-auto text-center lg:text-left">
        <h1 
          ref={headingRef} 
          className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-tight tracking-tight mb-8 sm:mb-12 text-white"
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
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed text-white mb-6 sm:mb-8"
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
              background: "linear-gradient(135deg, #54BB74 0%, #4A9B63 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 20px rgba(84, 187, 116, 0.3)"
            }}
          >
            LIMI Hub
          </span> is a permanently installed AI engine that brings awareness, memory, and interactivity into your environment — operating quietly in the background of everything you do.
        </p>
        
        <p 
          ref={paragraph2Ref} 
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed mb-6 sm:mb-8 font-semibold"
          style={{ 
            fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
            fontSize: "clamp(1.125rem, 3vw, 1.875rem)",
            lineHeight: "clamp(1.4, 1.5, 1.6)",
            maxWidth: "clamp(25rem, 90vw, 60rem)",
            background: "linear-gradient(135deg, #ffffff 0%, #54BB74 50%, #ffffff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "0 0 30px rgba(84, 187, 116, 0.4)"
          }}
        >
          We power Contextual Intelligence across every surface.
        </p>
        
        <p 
          className="mt-8 text-2xl sm:text-3xl md:text-4xl font-bold italic text-white/90"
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
            background: "linear-gradient(90deg, #54BB74, transparent)",
            opacity: 0.8
          }}
        />
      </div>
    </section>
  );
}
