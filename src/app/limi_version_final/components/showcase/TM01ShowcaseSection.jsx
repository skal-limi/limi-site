"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TM01ShowcaseSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paragraph1Ref = useRef(null);
  const paragraph2Ref = useRef(null);
  const specsRef = useRef(null);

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

      // Animate specs section
      gsap.fromTo(specsRef.current, 
        { opacity: 0, y: 40, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8,
          delay: 0.9,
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

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[80vh] sm:min-h-[85vh] md:min-h-[90vh] lg:min-h-screen  py-8 md:px-8 md:py-12 lg:px-32 lg:py-16 flex items-center"
      style={{
        backgroundColor: "#F3F4F5",
        color: "#ffffff"
      }}
    >
      {/* Background Image - Optimized for mobile */}
      <Image
        src="/limiFinal/section-2.png"
        alt="LIMI Ecosystem Background"
        fill
        sizes="100vw"
        className="object-cover object-center"
        quality={85}
        priority={false}
      />
      <div className="relative z-10 w-full max-w-7xl px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center h-full">
          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-between h-full py-8">
            {/* Top Box */}
            <div className="flex flex-col">
              <h2 
                ref={headingRef} 
                className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 sm:mb-6 text-white"
                style={{ 
                  fontFamily: "var(--font-amenti), serif",
                  fontSize: "clamp(2rem, 6vw, 4.5rem)",
                  letterSpacing: "clamp(-0.03em, -0.02em, -0.01em)",
                  lineHeight: "clamp(1.05, 1.1, 1.15)"
                }}
              >
                One Ecosystem. <span className="whitespace-nowrap">Every Connection.</span>
              </h2>
              
              <p 
                ref={paragraph1Ref} 
                className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-white/90 mb-3 sm:mb-4"
                style={{ 
                  fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: "clamp(0.875rem, 2.5vw, 1.25rem)",
                  lineHeight: "clamp(1.6, 1.7, 1.8)",
                  maxWidth: "clamp(18rem, 85vw, 50rem)"
                }}
              >
                LIMI AI is an open platform — integrating specialized AIs and real-world services through voice or app. Your space becomes a hub for collaborative intelligence.
              </p>
              
              <p 
                ref={paragraph2Ref} 
                className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-white/90 mb-4 sm:mb-6"
                style={{ 
                  fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                  fontSize: "clamp(0.875rem, 2.5vw, 1.25rem)",
                  lineHeight: "clamp(1.6, 1.7, 1.8)",
                  maxWidth: "clamp(18rem, 85vw, 50rem)"
                }}
              >
                One voice. Infinite capability.
              </p>
            </div>

            {/* Bottom Box */}
            <div className="flex flex-col">
              {/* Specs Grid */}
              <div 
                ref={specsRef} 
                className="pt-3 sm:pt-4 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-white/80"
                style={{
                  fontSize: "clamp(0.75rem, 2vw, 0.875rem)"
                }}
              >
                <div className="flex flex-col gap-1">
                  <span 
                    className="font-semibold text-white"
                    style={{ fontFamily: "var(--font-amenti), serif" }}
                  >
                    AI App Store
                  </span>
                  <span 
                    className="opacity-90"
                    style={{ fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" }}
                  >
                    Connect ChatGPT, Gemini, Eleven Labs, Suno and other specialized AIs instantly.
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span 
                    className="font-semibold text-white"
                    style={{ fontFamily: "var(--font-amenti), serif" }}
                  >
                    Integration Dashboard
                  </span>
                  <span 
                    className="opacity-90"
                    style={{ fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" }}
                  >
                    Link calendars, rides, shopping, and productivity tools (Google Drive, Uber, Asda, Slack).
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span 
                    className="font-semibold text-white"
                    style={{ fontFamily: "var(--font-amenti), serif" }}
                  >
                    Seamless Onboarding
                  </span>
                  <span 
                    className="opacity-90"
                    style={{ fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" }}
                  >
                    Automatic device registration feels like magic — no drivers, no manual setup.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
