"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "../../lib/gsapConfig";

import { ScrollTrigger } from "gsap/ScrollTrigger";

const TransformHeroSection = () => {
  const sectionRef = useRef(null);
  const videoWrapperRef = useRef(null);
  const videoRef = useRef(null);

  const content = {
    centerHero: {
      eyebrow: "A Forever System for Ambient AI.",
      heading: "We’re building the infrastructure for the future of AI.",
      subtext:
        "Not just devices — a living, upgradable system that powers intelligence across every surface of your world.",
      ctas: [
        { text: "Explore the Platform", href: "#platform", variant: "primary" },
        { text: "Contact Us", href: "#contact", variant: "secondary" },
      ],
      video: {
        src: "/limiFinal/base_new.m4v",
        poster: "/images/video-poster.jpg",
        muted: true,
        autoplay: true,
        loop: true,
        playsInline: true,
      },
    },
  };

  useEffect(() => {
    if (!sectionRef.current || !videoWrapperRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    // sticky wrapper setup
    gsap.set(videoWrapperRef.current, {
      position: "sticky",
      top: "10vh", // overridden by Tailwind class top-* below; this prevents FOUC
      zIndex: 10,
    });

    // basic entrance for heading block
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current.querySelector("[data-hero-head]"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCtaClick = (e, href) => {
    // Allow native browser behavior for external links
    const isExternal = /^https?:\/\//i.test(href);
    if (isExternal) return;

    // Smooth scroll for in-page anchors
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Transform hero"
      className={[
        // Background radial gradient
        "w-full min-h-screen flex flex-col items-center justify-center overflow-x-hidden",
        "bg-[radial-gradient(900px_600px_at_50%_10%,#3a3d42_0%,#2B2D2F_35%,#1e2022_65%,#000000_90%),linear-gradient(to_bottom,rgba(0,0,0,0)_60%,#000000_100%)]",
        // Header offset + vertical padding (approximation of your calc/clam p)
        "pt-[clamp(60px,15vw,80px)] pb-[clamp(2rem,8vh,5rem)]",
      ].join(" ")}
    >
      {/* Content Block */}
      <div
        data-hero-head
        className={[
          "max-w-[56rem] w-full text-center flex flex-col items-center",
          "gap-[clamp(0.75rem,3vw,1.25rem)]",
          "px-[clamp(1rem,4vw,3rem)]",
          "font-sans",
        ].join(" ")}
      >
        {/* Eyebrow */}
        <p className="m-0 uppercase text-white font-semibold tracking-[0.12em] mt-12 text-[0.8rem]">
          {content.centerHero.eyebrow}
        </p>

        {/* Heading */}
        <h1 className="m-0 text-white font-black leading-tight tracking-[-0.01em] text-[clamp(2rem,6vw,3.25rem)]">
          {content.centerHero.heading}
        </h1>

        {/* Subtext */}
        <p className="m-0 text-white/65 leading-[1.7] text-[clamp(0.95rem,1.2vw,1.05rem)] max-w-[clamp(18rem,85vw,42rem)]">
          {content.centerHero.subtext}
        </p>

        {/* CTAs */}
        <div className="mt-[clamp(0.5rem,2vw,0.75rem)] flex flex-wrap justify-center gap-4 w-full">
          {content.centerHero.ctas.map((cta, i) => {
            const isPrimary = cta.variant !== "secondary";
            return (
              <a
                key={i}
                href={cta.href}
                onClick={(e) => handleCtaClick(e, cta.href)}
                className={[
                  "inline-flex items-center justify-center min-h-11 min-w-[160px]",
                  "px-[clamp(1rem,3vw,1.25rem)] py-[clamp(0.75rem,2.5vw,0.9rem)]",
                  "rounded-[clamp(6px,2vw,10px)] text-[clamp(0.9rem,2.5vw,1rem)] font-semibold transition-all",
                  isPrimary
                    ? "bg-[#3BAE5E] text-white shadow-[0_6px_16px_rgba(0,0,0,0.12)] hover:bg-[#319C53] hover:-translate-y-[1px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3BAE5E]"
                    : "bg-transparent text-white border-2 border-white hover:bg-white/5 hover:-translate-y-[1px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white",
                ].join(" ")}
              >
                {cta.text}
              </a>
            );
          })}
        </div>
      </div>

      {/* Video Frame */}
      <div
        ref={videoWrapperRef}
        className={[
          "w-full max-w-[90vw] mx-auto", // Constrain width on larger screens
          "h-[50vh] md:h-[60vh] lg:h-[70vh]", // Reduced height for better proportions
          "overflow-hidden z-10",
          "sticky top-[10vh] md:top-[15vh]",
          "rounded-[8px] md:rounded-[12px]",
          "shadow-[0_16px_40px_rgba(0,0,0,0.12)]",
          "mt-8 md:mt-12",
          "bg-black",
        ].join(" ")}
      >
        <video
          ref={videoRef}
          src={content.centerHero.video.src}
          poster={content.centerHero.video.poster}
          muted={content.centerHero.video.muted}
          autoPlay={content.centerHero.video.autoplay}
          loop={content.centerHero.video.loop}
          playsInline={content.centerHero.video.playsInline}
          aria-label="Product overview video"
          className="w-full h-full object-contain" // Always use contain to prevent cropping
        />
      </div>
    </section>
  );
};

export default TransformHeroSection;
