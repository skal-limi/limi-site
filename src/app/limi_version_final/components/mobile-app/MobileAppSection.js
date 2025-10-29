"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MobileAppSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const videosRef = useRef([]);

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

      // Animate videos with stagger
      gsap.fromTo(videosRef.current, 
        { opacity: 0, y: 60, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8,
          delay: 0.6,
          stagger: 0.3,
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
      id="mobile-app"
      ref={sectionRef}
      className="w-full flex items-center px-4 py-8 md:px-8 md:py-12 lg:px-32 lg:py-16 light-section-white"
      aria-label="Mobile app"
      style={{
        backgroundColor: "#ffffff"
      }}
    >
      {/* Content Container */}
      <div 
        className="w-full max-w-7xl mx-auto text-center"
      >
        {/* Heading */}
        <h2 
          ref={headingRef}
          className="mb-3"
          style={{
            fontFamily: "var(--font-amenti), serif",
            fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "0.02em",
            color: "#1f2937"
          }}
        >
          Your Space, Powered by a Hub and Controlled by You.
        </h2>

        {/* Subtext */}
        <p 
          ref={descriptionRef}
          className="mx-auto mb-6 sm:mb-8 md:mb-9"
          style={{
            fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
            fontSize: "clamp(0.875rem, 2.5vw, 1.125rem)",
            fontWeight: 400,
            lineHeight: "clamp(1.6, 1.7, 1.8)",
            color: "#6b7280",
            maxWidth: "clamp(18rem, 90vw, 52rem)",
            textAlign: "center"
          }}
        >
          The LIMI AI applications extends that intelligence into your hand, allowing you to interact, monitor, teach, and personalize your environment effortlessly.
        </p>

        {/* LIMI AI Dashboard Video */}
        <div 
          className="dashboard-video-container"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            padding: "0 1rem"
          }}
        >
          <div 
            ref={el => videosRef.current[0] = el}
            className="video-container"
            style={{
              backgroundColor: "#d9d9d9",
              borderRadius: "clamp(8px, 2vw, 12px)",
              boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              maxWidth: "1200px",
              aspectRatio: "16/9",
              minHeight: "300px"
            }}
          >
            <video 
              src="/limiai/LIMI_AI_Dashboard.mp4"
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain"
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div style="color: #9ca3af; font-size: 0.875rem;">LIMI AI Dashboard Preview</div>';
              }}
            />
          </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style jsx>{`
        .dashboard-video-container {
          padding: 0 1rem;
        }
        
        @media (max-width: 768px) {
          .dashboard-video-container {
            padding: 0 0.5rem !important;
          }
          
          .gallery-grid {
            flex-direction: column !important;
            gap: clamp(1.5rem, 4vw, 2.5rem) !important;
          }
          
          .video-container {
            width: 100% !important;
            aspectRatio: 16/10 !important;
            minHeight: 250px !important;
            maxWidth: none !important;
          }
        }
        
        @media (max-width: 480px) {
          .dashboard-video-container {
            padding: 0 !important;
          }
          
          .video-container {
            aspectRatio: 16/11 !important;
            minHeight: 200px !important;
            borderRadius: clamp(4px, 1vw, 8px) !important;
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
