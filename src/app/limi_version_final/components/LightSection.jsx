// app/limi_version_final/components/FutureSection.jsx
"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LightSection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const heading1Ref = useRef(null);
  const heading2Ref = useRef(null);
  const paragraph1Ref = useRef(null);
  const paragraph2Ref = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate image from left
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: -100, scale: 0.9 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 40%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate first heading
      gsap.fromTo(heading1Ref.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate second heading
      gsap.fromTo(heading2Ref.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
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
          duration: 0.7,
          delay: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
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
          duration: 0.7,
          delay: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate floating icon with continuous float effect
      gsap.fromTo(iconRef.current,
        { opacity: 0, scale: 0, rotate: -180 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Continuous floating animation for icon
      gsap.to(iconRef.current, {
        y: -15,
        duration: 2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full  relative bg-white light-section-white">
       <div ref={iconRef} className="absolute bottom-4 right-4 w-[5rem] h-[5rem] md:w-[8rem] md:h-[8rem] lg:w-[10rem] lg:h-[10rem]">
  <Image
    src="/limiFinal/light-section-icon.png"
    alt=""
    width={240}
    height={240}
    className="object-contain w-full h-full"
  />
</div>
      <div className="mx-auto max-w-7xl px-4 h-full">

        <div className="flex flex-col lg:flex-row items-center h-full gap-20 py-20">
          {/* Left Side - Image */}
          <div ref={imageRef} className="w-full lg:w-[35%] h-[50vh] lg:h-[60vh] relative mb-10 lg:mb-0 lg:pr-10 pl-2 pb-2">
            <Image
              src="/limiFinal/light_section_image.png"
              alt="LIMI AI Platform"
              fill
              className="object-cover rounded-3xl"
              priority
            />
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-1/2 space-y-2">
            <h1
            ref={heading1Ref}
            style={{ 
            fontFamily: "var(--font-amenti), serif",
           }} className="text-4xl sm:text-5xl text-center sm:text-left md:text-7xl font-bold text-gray-900">
              We're Not a Light
            </h1>
            <h1
            ref={heading2Ref}
            style={{ 
            fontFamily: "var(--font-amenti), serif",
          
            }} className="text-4xl sm:text-5xl text-center sm:text-left md:text-7xl font-bold text-gray-900 mb-8">
              We're a <span style={{color: '#10B981'}}>Platform</span>
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <p ref={paragraph1Ref} className="text-lg text-center sm:text-left md:text-xl text-gray-600 leading-relaxed">
                We began with light because every space already has one — and that's the perfect foundation for intelligence. But what we're building goes far beyond illumination.
              </p>
              
              <p ref={paragraph2Ref} className="text-lg text-center sm:text-left md:text-xl text-gray-600 leading-relaxed">
                LIMI AI is a platform that lets you install, upgrade, and orchestrate any form of ambient intelligence — from voice and sensing to full spatial awareness — using the same modular infrastructure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LightSection;