"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MainHeroSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subheadingRef = useRef(null);
  const ctaRef = useRef(null);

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
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate subheading
      gsap.fromTo(subheadingRef.current, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate CTA button
      gsap.fromTo(ctaRef.current, 
        { opacity: 0, y: 20, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.6,
          delay: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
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
      className="relative min-h-[85vh] sm:min-h-[90vh] md:min-h-screen flex items-center px-4 py-8 md:px-8 md:py-12 lg:px-32 lg:py-16"
      aria-label="Hero"
    >
      {/* Hero Background Image */}
      <Image
        src="/limi_assets/heroimage.jpg"
        alt="LIMI Smart Home Technology"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
        quality={85}
      />
      {/* Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: "linear-gradient(90deg, rgba(255,255,255,0.90) 0%, rgba(255,255,255,0.80) 42%, rgba(255,255,255,0.35) 68%, rgba(255,255,255,0.05) 100%)"
        }}
      />

      {/* Content Container */}
      <div 
        className="relative z-10 w-full max-w-7xl mx-auto"
      >
        <div className="flex flex-col items-start">
          {/* Feature Highlights */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200/50">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">AI-Powered</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200/50">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">Privacy First</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200/50">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">Ambient Intelligence</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 
            ref={headingRef}
            className="mb-5"
            style={{
              color: "#0E0E0D",
              fontFamily: "var(--font-amenti), serif",
              fontSize: "clamp(2rem, 7vw, 4.5rem)",
              fontWeight: 700,
              lineHeight: "clamp(1.05, 1.1, 1.15)",
              letterSpacing: "clamp(-0.03em, -0.02em, -0.01em)",
              maxWidth: "clamp(15ch, 90vw, 22ch)",
              whiteSpace: "pre-wrap",
              textShadow: "0 2px 4px rgba(0,0,0,0.1)"
            }}
          >
            {"We're building the future of AI and we cannot wait for you to experience it."}
          </h1>

          {/* Subheading */}
          <p 
            ref={subheadingRef}
            className="mb-9"
            style={{
              color: "#374151",
              fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
              fontSize: "clamp(0.875rem, 2.5vw, 1.125rem)",
              fontWeight: 400,
              lineHeight: "clamp(1.6, 1.7, 1.8)",
              maxWidth: "clamp(18rem, 85vw, 50rem)",
              textShadow: "0 1px 2px rgba(0,0,0,0.05)"
            }}
          >
            The first Ambient AI that truly understands you. LIMI isn't just another AI assistant — it's your AI shadow under any light that learns, adapts, and anticipates your needs before you do.
          </p>

          {/* CTA Button */}
          <Link 
            ref={ctaRef}
            href="#demo"
            role="button"
            className="inline-flex items-center gap-3 transition-all duration-200 ease-out hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            style={{
              backgroundColor: "#50C878",
              color: "#ffffff",
              padding: "clamp(0.75rem, 2.5vw, 1rem) clamp(1.5rem, 3vw, 2rem)",
              borderRadius: "clamp(12px, 2vw, 16px)",
              border: "1px solid rgba(0,0,0,0.1)",
              boxShadow: "0 8px 24px rgba(80, 200, 120, 0.25), inset 0 -2px 0 rgba(0,0,0,0.1)",
              fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
              fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
              fontWeight: 600,
              textDecoration: "none",
              minHeight: "48px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center"
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#45B86B";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 12px 32px rgba(80, 200, 120, 0.35), inset 0 -2px 0 rgba(0,0,0,0.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#50C878";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 8px 24px rgba(80, 200, 120, 0.25), inset 0 -2px 0 rgba(0,0,0,0.1)";
            }}
          >
            <span>Join the Waitlist</span>
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>

      {/* Responsive Styles */}
      <style jsx>{`
        @media (max-width: 640px) {
          .hero-container {
            padding-left: 1rem;
            padding-right: 1rem;
            padding-top: 5rem;
            padding-bottom: 5rem;
          }
          
          .hero-heading {
            max-width: 24ch;
          }
          
          .hero-subheading {
            max-width: 60ch;
          }
        }
        
        @media (min-width: 1024px) {
          .hero-container {
            padding-left: 6rem;
            padding-right: 6rem;
          }
          
          .hero-heading {
            max-width: 22ch;
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          .transition-all {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
