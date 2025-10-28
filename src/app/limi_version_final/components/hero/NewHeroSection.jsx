"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function NewHeroSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paragraph1Ref = useRef(null);
  const paragraph2Ref = useRef(null);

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[80vh] sm:min-h-[85vh] md:min-h-screen text-white px-4 py-8 md:px-8 md:py-12 lg:px-32 lg:py-16 flex items-center sm:items-start justify-start"
    >
      {/* Background Image */}
      <Image
        src="/limiFinal/section-3.png"
        alt="LIMI AI Environment Background"
        fill
        sizes="100vw"
        className="object-cover object-center"
        quality={80}
        priority={false}
      />
      {/* Overlay for text legibility */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.05) 70%, rgba(0,0,0,0.00) 100%)'
        }}
      />
      
      {/* Content container */}
      <div className="relative max-w-7xl mx-auto w-full text-left z-10">
        <h1 
          ref={headingRef} 
          className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-4 sm:mb-5 md:mb-6 text-white"
          style={{ 
            textWrap: 'balance',
            fontFamily: "var(--font-amenti), serif",
            fontSize: "clamp(2rem, 8vw, 5rem)",
            lineHeight: "clamp(1.1, 1.2, 1.3)",
            letterSpacing: "clamp(-0.02em, -0.01em, 0em)"
          }}
        >
          Where It Changes Everything
        </h1>
        
        <p 
          ref={paragraph1Ref} 
          className="text-sm xs:text-base sm:text-lg md:text-2xl leading-relaxed text-white mb-6 sm:mb-8 md:mb-10 font-medium"
          style={{ 
            fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
            fontSize: "clamp(1rem, 3.5vw, 1.5rem)",
            lineHeight: "clamp(1.6, 1.7, 1.8)",
            maxWidth: "clamp(18rem, 85vw, 50rem)"
          }}
        >
          LIMI AI is already reshaping how spaces think and serve people.
        </p>
        
        <div 
          ref={paragraph2Ref} 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl"
        >
          {[
            {
              title: 'Hospitality',
              description: 'Adaptive lighting and voice concierge experiences.'
            },
            {
              title: 'Senior Care',
              description: 'Privacy-first monitoring and frailty alerts.'
            },
            {
              title: 'Commercial Real Estate',
              description: 'Occupancy insight and energy optimization.'
            },
            {
              title: 'Retail',
              description: 'Dynamic ambience that responds to customer flow.'
            },
            {
              title: 'Advanced Homes',
              description: 'Effortless comfort without apps or screens.'
            }
          ].map((item, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm p-4 sm:p-5 rounded-lg border border-white/10 hover:border-[#50C878]/50 transition-all duration-300">
              <h3 className="text-[#50C878] font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-white/90 text-sm sm:text-base">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
