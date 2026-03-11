"use client";

import { useEffect, useRef, useState } from "react";

const FinalHeroSection = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const headingRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  // Character-by-character GSAP reveal
  useEffect(() => {
    if (!headingRef.current) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");

      const chars = headingRef.current.querySelectorAll(".hero-char");
      const indicator = scrollIndicatorRef.current;

      ctx = gsap.context(() => {
        gsap.set(chars, { opacity: 0, y: 40 });
        if (indicator) gsap.set(indicator, { opacity: 0 });

        gsap.to(chars, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.04,
          ease: "power3.out",
          delay: 0.6,
        });

        if (indicator) {
          gsap.to(indicator, {
            opacity: 1,
            duration: 1,
            delay: 2.2,
            ease: "power2.out",
          });
        }
      });
    };

    init();
    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const renderChars = (text) => {
    return text.split("").map((char, i) => (
      <span
        key={i}
        className="hero-char inline-block"
        style={{ whiteSpace: char === " " ? "pre" : undefined }}
      >
        {char}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full bg-black overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          style={{ transform: "translateZ(0)" }}
        >
          <source src="/limiFinal/base_new.webm" type="video/webm" />
          <source src="/limiFinal/hero_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <h1
          ref={headingRef}
          className="font-amenti font-medium text-center leading-[1.1] tracking-[-0.03em]"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 7rem)",
          }}
        >
          <span className="block">{renderChars("Infrastructure")}</span>
          <span className="block">{renderChars("for Invisible AI")}</span>
        </h1>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-white/20 overflow-hidden">
          <div className="w-full h-full bg-white/60 animate-scrollLine" />
        </div>
      </div>
    </section>
  );
};

export default FinalHeroSection;
