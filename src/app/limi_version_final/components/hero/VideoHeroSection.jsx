"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "../../lib/gsapConfig";
import Button from "../../../components/ui/Button";
import { Link as ScrollLink } from "react-scroll";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VideoHeroSection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate content in with a slight stagger
      gsap.from(contentRef.current.children, {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom-=10%",
          toggleActions: "play none none none"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80"
        >
          <source src="/limiFinal/base_new.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div 
        ref={contentRef}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white"
      >
        <h2 className="text-sm sm:text-base mt-18 font-semibold tracking-widest uppercase mb-4 opacity-90">
          A Forever System for Ambient <span className="text-[#50C878]">AI</span>
        </h2>
        
        <h1 className="text-3xl sm:text-5xl md:text-6xl text-gray-300 font-bold mb-6 leading-tight">
          We're building the infrastructure for the future of <span className="text-[#50C878]">AI</span>
        </h1>
        
        {/* <p className="text-lg sm:text-xl md:text-2xl font-light mb-8 leading-relaxed max-w-3xl mx-auto">
          Not just devices — a living, upgradable system that powers intelligence across every surface of your world.
        </p> */}
        
        <p className="text-xl sm:text-4xl font-medium mb-10">
          One <span className="text-[#50C878]">install.</span> Infinite <span className="text-[#50C878]">possibilities.</span>
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
          <ScrollLink to="features" smooth={false} spy={true} duration={400} offset={-100}>
            <Button as="span" variant="secondary">
              Explore the Features
            </Button>
          </ScrollLink>
          <ScrollLink to="contact" smooth={false} spy={true} duration={400} offset={-110}>
            <Button as="span" variant="outline" className="border-white text-white hover:bg-white/10">
              Contact Us
            </Button>
          </ScrollLink>
        </div>
      </div>
    </section>
  );
};

export default VideoHeroSection;
