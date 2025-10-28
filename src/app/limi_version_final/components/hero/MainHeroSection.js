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
        src="/limiFinal/heroimage.jpg"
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
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-black/80">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-900">AI-Powered</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-black/80">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">Privacy First</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-black/80">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">Ambient Intelligence</span>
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
            className="bg-[#45B86B] text-white px-8 py-3 rounded-md font-medium cursor-pointer
                     hover:bg-white hover:text-[#4AAC69] hover:border-2 hover:border-[#4AAC69]"
          >
            Join the Waitlist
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
