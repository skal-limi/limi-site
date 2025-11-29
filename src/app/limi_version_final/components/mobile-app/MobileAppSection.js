"use client";

import React, { useEffect, useRef } from "react";

export default function MobileAppSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const videosRef = useRef([]);
  const dashboardVideoRef = useRef(null);

  useEffect(() => {
    let ctx;

    const setupGsap = async () => {
      if (!sectionRef.current) return;

      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Animate heading
        gsap.fromTo(
          headingRef.current,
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
              toggleActions: "play none none reverse",
            },
          }
        );

        // Animate description
        gsap.fromTo(
          descriptionRef.current,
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
              toggleActions: "play none none reverse",
            },
          }
        );

        // Animate videos with stagger
        gsap.fromTo(
          videosRef.current,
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
              toggleActions: "play none none reverse",
            },
          }
        );
      }, sectionRef);
    };

    setupGsap();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  useEffect(() => {
    const videoEl = dashboardVideoRef.current;
    if (!videoEl) return;

    const tryPlay = () => {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.catch(() => {});
      }
    };

    tryPlay();

    const handleInteraction = () => {
      tryPlay();
    };

    const handleVisibility = () => {
      if (!dashboardVideoRef.current) return;
      const rect = dashboardVideoRef.current.getBoundingClientRect();
      const visible = rect.top < window.innerHeight && rect.bottom > 0;
      if (visible) {
        tryPlay();
      } else {
        dashboardVideoRef.current.pause();
      }
    };

    window.addEventListener("scroll", handleVisibility, { passive: true });
    window.addEventListener("touchstart", handleInteraction, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleVisibility);
      window.removeEventListener("touchstart", handleInteraction);
    };
  }, []);

  return (
    <section 
      id="mobile-app"
      ref={sectionRef}
      className="w-full flex items-center justify-center min-h-screen max-h-screen overflow-hidden px-4 py-8 md:px-8 lg:px-32"
      aria-label="Mobile app"
      style={{
        backgroundColor: "#000000"
      }}
    >
      {/* Content Container */}
      <div 
        className="w-full max-w-7xl mx-auto text-center flex flex-col justify-center items-center"
        style={{
          height: "calc(100vh - 8rem)",
          padding: '1rem 0'
        }}
      >
        {/* Heading */}
        <p 
          ref={headingRef}
          className="mb-3 text-2xl font-medium text-white md:text-3xl lg:text-4xl"
          style={{
            lineHeight: 1.1,
            letterSpacing: "0.02em",
            color: "white"
          }}
        >AI Powered by a Hub. Controlled by You.
        </p>

        {/* Subtext */}
        <p 
          ref={descriptionRef}
          className="mx-auto mb-6 sm:mb-8 md:mb-9"
          style={{
            fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
            fontSize: "clamp(0.875rem, 2.5vw, 1.125rem)",
            fontWeight: 400,
            lineHeight: "clamp(1.6, 1.7, 1.8)",
            color: "white",
            maxWidth: "clamp(18rem, 90vw, 52rem)",
            textAlign: "center"
          }}
        >
          All features are integrated and orchestrated by the Limi  Ambient Intelligence Hub to allow  your space  to response to your needs instantly and effortlessly.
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
              backgroundColor: "black",
              borderRadius: "clamp(8px, 2vw, 12px)",
              boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              maxWidth: "1000px",
              aspectRatio: "16/10",
              maxHeight: "60vh",
              minHeight: "200px"
            }}
          >
            <video 
              ref={dashboardVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain"
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div style="color: #9ca3af; font-size: 0.875rem;">LIMI AI Dashboard Preview</div>';
              }}
            >
              <source src="/limiai/LIMI_AI_Dashboard.webm" type="video/webm" />
              <source src="/limiai/LIMI_AI_Dashboard.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style jsx>{`
        .dashboard-video-container {
          padding: 0 1rem;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          flex: 1;
          min-height: 0;
        }
        
        @media (max-width: 768px) {
          .dashboard-video-container {
            padding: 0 0.5rem !important;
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
