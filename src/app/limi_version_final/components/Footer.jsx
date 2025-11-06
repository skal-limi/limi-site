"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const contentRef = useRef(null);
  const contactRef = useRef(null);
  const brandingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate main content
      gsap.fromTo(contentRef.current, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate contact section
      gsap.fromTo(contactRef.current, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate branding with scale effect
      gsap.fromTo(brandingRef.current, 
        { opacity: 0, scale: 0.8 },
        { 
          opacity: 1, 
          scale: 1,
          duration: 1.2,
          delay: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer id="footer" ref={footerRef} className="bg-black px-4 sm:px-8 lg:px-16 xl:px-32 rounded-xl sm:rounded-2xl lg:rounded-3xl py-8 sm:py-12 lg:py-16 text-white">
      {/* Main Div 1 - Four columns in a row */}
      <div ref={contentRef} className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-6 sm:gap-8 lg:gap-16">
          {/* Left Side - Ambient Intelligence */}
          <div className="space-y-3 sm:space-y-4 flex-1">
            <h3 className="text-lg sm:text-xl font-semibold text-white" style={{ fontFamily: "var(--font-amenti), serif" }}>Ambient Intelligence</h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-sm" style={{ fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" }}>
              Building the infrastructure for AI that lives seamlessly in every space, powering the future of human-AI interaction.
            </p>
          </div>

          {/* Right Side - Company, Legal, and Contact Us */}
          <div className="flex flex-col sm:flex-row justify-end gap-6 sm:gap-8 lg:gap-16 flex-1">
            {/* Company */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-semibold text-white" style={{ fontFamily: "var(--font-amenti), serif" }}>Company</h3>
              <nav className="flex flex-col space-y-2 sm:space-y-3">
                <a 
                  href="#" 
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
                >
                  Platform
                </a>
                <a 
                  href="#" 
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
                >
                  Infrastructure
                </a>
                <a 
                  href="#" 
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
                >
                  Global Rollout
                </a>
                <a 
                  href="#" 
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
                >
                  Partnership
                </a>
                <a 
                  href="#" 
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
                >
                  Contact
                </a>
              </nav>
            </div>

            {/* Legal */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-semibold text-white" style={{ fontFamily: "var(--font-amenti), serif" }}>Legal</h3>
              <nav className="flex flex-col space-y-2 sm:space-y-3">
                <a 
                  href="#" 
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
                >
                  Terms of Service
                </a>
                <a 
                  href="#" 
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
                >
                  Privacy Policy
                </a>
                <a 
                  href="#" 
                  className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
                >
                  Refund Policy
                </a>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Main Div 2 - Contact Us */}
      <div ref={contactRef} className="max-w-6xl mx-auto pt-6 sm:pt-8">
        <div className="flex flex-col space-y-2">
          <h3 className="text-lg sm:text-xl font-semibold text-white" style={{ fontFamily: "var(--font-amenti), serif" }}>Contact Us</h3>
          {/* Email */}
          <a 
            href="mailto:hello@limiai.co" 
            className="text-base sm:text-lg text-gray-300 hover:text-white transition-colors duration-300 ease-in-out"
          >
            hello@limiai.co
          </a>

          {/* Social Icons */}
          <div className="flex space-x-4 sm:space-x-6">
            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/company/limi-ai/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-300 ease-in-out"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            {/* X (Twitter) */}
            <a 
              href="https://x.com/Limiai_uk" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-300 ease-in-out"
              aria-label="X (Twitter)"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* YouTube */}
            <a 
              href="https://www.youtube.com/@limi_ai" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-300 ease-in-out"
              aria-label="YouTube"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Div 3 - Large LIMI text with gradient */}
      <div ref={brandingRef} className="max-w-7xl mx-auto mt-6 sm:mt-8 lg:mt-12">
        <div className="flex flex-col items-center space-y-4">
          <h1 
            className="font-black leading-none select-none flex items-baseline"
            style={{
              fontFamily: 'var(--font-amenti), serif',
              fontSize: 'clamp(3rem, 15vw, 18rem)',
              filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.1))'
            }}
          >
            <span
              style={{

                color: '#93CFA2', 
              }}
            >
            </span>
            <span
              style={{
                fontFamily: 'var(--font-amenti), serif',
                color: '#f6efef',
                letterSpacing: '0.2em'
              }}
            >
              LIMI
            </span>
            <span style={{ marginLeft: '0.2em' }}>&nbsp;</span>
            <span
               style={{
                 fontFamily: 'var(--font-amenti), serif',
                 color: '#93CFA2',
                 letterSpacing: '0.2em'
               }}
             >
              AI
            </span>
          </h1>
          
          {/* Tagline and Copyright */}
          <div className="text-center space-y-2">
            <p 
              className="text-sm sm:text-base text-gray-400 tracking-wider uppercase"
              style={{ fontFamily: 'var(--font-amenti), serif' }}
            >
              INVISIBLE BY DESIGN, INTELLIGENT BY NATURE.
            </p>
            <p 
              className="text-xs sm:text-sm text-gray-500"
              style={{ fontFamily: 'var(--font-amenti), serif' }}
            >
              © LIMI AI 2025. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
