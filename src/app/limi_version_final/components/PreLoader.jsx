"use client";

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const PreLoader = ({ onComplete }) => {
  const preloaderRef = useRef(null);
  const stripRef = useRef(null);
  const textRef = useRef(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const currentWordIndexRef = useRef(0);
  
  // Words sequence - only three words
  const words = ['Think', 'Learn', 'Adapt'];


  
  // Function to split text into spans and animate
  const animateText = (text, container) => {
    if (!container) return;
    
    // Clear previous content
    container.innerHTML = '';
    
    // Split text into characters and create spans
    const chars = text.split('').map((char, index) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translate3d(0, 50px, 0)';
      span.style.backfaceVisibility = 'hidden';
      span.style.webkitBackfaceVisibility = 'hidden';
      container.appendChild(span);
      return span;
    });
    
    // Animate characters with improved settings
    gsap.to(chars, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.02,
      force3D: true,
      transformOrigin: 'center center'
    });
  };
  
  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = 'hidden';
    
    // Ensure font is loaded before starting animation
    const ensureFontLoaded = async () => {
      try {
        // Wait for Amenti font to load
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
          
          // Additional check for Amenti font specifically
          if (document.fonts.check) {
            const fontLoaded = document.fonts.check('800 100px var(--font-amenti), Amenti');
            if (!fontLoaded) {
              // Wait a bit more for font to load
              await new Promise(resolve => setTimeout(resolve, 100));
            }
          }
        } else {
          // Fallback for browsers without font loading API
          await new Promise(resolve => setTimeout(resolve, 200));
        }
      } catch (error) {
        console.warn('Font loading check failed:', error);
        // Continue with animation even if font check fails
      }
    };
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    const startAnimation = async () => {
      // Ensure font is loaded first
      await ensureFontLoaded();
      
      if (prefersReducedMotion) {
        // Simple fade out for reduced motion
        setTimeout(() => {
          gsap.to(preloaderRef.current, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
              document.body.style.overflow = '';
              onComplete?.();
            }
          });
        }, 1000);
        return;
      }

      // Main animation timeline
      const tl = gsap.timeline();
      
      // Initial setup - strip starts at 20vh and expands to 100vh
      gsap.set(stripRef.current, {
        height: '20vh', // Start at 20vh
        transformOrigin: 'center center'
      });
      
      // Initial text animation
      animateText(words[0], textRef.current);
      
      // Smooth strip expansion from 20vh to 100vh with word changes
      tl
      // Single smooth expansion - from 20vh to 100vh
      .to(stripRef.current, {
        height: '100vh', // Expand to full viewport height
        duration: 4.0, // Increased duration for slower progression
        ease: 'power2.inOut',
        onUpdate: function() {
          const progress = this.progress();
          // Slower word changes - only at 40% and 70% progress
          if (progress >= 0.4 && currentWordIndexRef.current === 0) {
            currentWordIndexRef.current = 1;
            setCurrentWordIndex(1);
            animateText(words[1], textRef.current);
          } else if (progress >= 0.7 && currentWordIndexRef.current === 1) {
            currentWordIndexRef.current = 2;
            setCurrentWordIndex(2);
            animateText(words[2], textRef.current);
          }
        }
      })
      
      // Fade out preloader
      .to(preloaderRef.current, {
        opacity: 0,
        scale: 1.02,
        duration: 0.6,
        ease: 'power2.out',
        delay: 0.5
      }, '+=0.4')
      .call(() => {
        document.body.style.overflow = '';
        onComplete?.();
      });
    };
    
    // Start the animation
    startAnimation();

    return () => {
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <div 
      ref={preloaderRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white"
      style={{ willChange: 'transform, opacity' }}
      aria-live="off"
    >
      {/* Black letterbox padding - top and bottom */}
      <div className="absolute inset-0 bg-black"></div>
      
      {/* White strip - no text inside */}
      <div 
        ref={stripRef}
        className="relative w-full bg-white"
        style={{ 
          height: '20vh', // Start at 20vh, GSAP willanimate to 100vh
          willChange: 'transform'
        }}
      >
      </div>

      {/* Animated text container - positioned on top */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <h1 
          ref={textRef}
          className="preloader-text-container text-black font-extrabold"
          style={{
            fontFamily: 'var(--font-amenti), "Amenti", serif',
            letterSpacing: '0.03em',
            lineHeight: '1.5',
            fontWeight: '800',
            color: '#000000',
            padding: '0.1em 0',
            textAlign: 'center',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'translate3d(0, 0, 0)',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale'
          }}
        >
          {/* Text will be dynamically inserted here by GSAP */}
        </h1>
      </div>
      
      <style jsx>{`
        .preloader-text-container {
          font-family: var(--font-amenti), 'Amenti', serif;
          /* Desktop - Large screens */
          font-size: min(10vw, 300px);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform: translate3d(0, 0, 0);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
          font-display: swap;
          visibility: visible;
        }
        
        .preloader-text-container h1,
        .preloader-text-container .split-parent,
        .preloader-text-container .split-char {
          font-size: inherit !important;
          letter-spacing: inherit !important;
          line-height: inherit !important;
          font-weight: inherit !important;
          color: inherit !important;
          overflow: visible !important;
          backface-visibility: hidden !important;
          -webkit-backface-visibility: hidden !important;
          transform: translate3d(0, 0, 0) !important;
        }
        
        .preloader-text-container .split-parent {
          overflow: visible !important;
          padding: 0.05em 0 !important;
        }
        
        .preloader-text-container span {
          backface-visibility: hidden !important;
          -webkit-backface-visibility: hidden !important;
          transform: translate3d(0, 0, 0) !important;
        }
        
        /* Tablet */
        @media (max-width: 1024px) {
          .preloader-text-container {
            font-size: min(18vw, 250px) !important;
          }
        }
        
        /* Mobile Large */
        @media (max-width: 768px) {
          .preloader-text-container {
            font-size: min(22vw, 180px) !important;
          }
        }
        
        /* Mobile Medium */
        @media (max-width: 480px) {
          .preloader-text-container {
            font-size: min(25vw, 140px) !important;
          }
        }
        
        /* Mobile Small */
        @media (max-width: 360px) {
          .preloader-text-container {
            font-size: min(28vw, 120px) !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PreLoader;
