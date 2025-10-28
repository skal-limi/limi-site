"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Bento = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subheadingRef = useRef(null);
  const bentoRefs = useRef([]);

  // Add refs for each bento box
  const addToBentoRefs = (el) => {
    if (el && !bentoRefs.current.includes(el)) {
      bentoRefs.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(headingRef.current, 
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );

      // Animate subheading
      gsap.fromTo(subheadingRef.current, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      );

      // Animate each bento box with staggered delay
      bentoRefs.current.forEach((box, index) => {
        gsap.fromTo(box,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: 0.3 + (index * 0.1),
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none none"
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="w-full py-16 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <h2 
            ref={headingRef}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            style={{
              fontFamily: 'var(--font-amenti), serif',
              lineHeight: '1.1',
              letterSpacing: '-0.02em'
            }}
          >
            Powerful Features, Seamless Integration
          </h2>
          <p 
            ref={subheadingRef}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
            style={{
              fontFamily: 'Poppins, system-ui, -apple-system, sans-serif',
              lineHeight: '1.6'
            }}
          >
            Discover how LIMI transforms your space with intelligent, adaptive technology
          </p>
        </div>

        {/* Bento Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
          {/* Left Side - 2x2 Grid */}
          <div className="lg:col-span-8 space-y-4 md:space-y-6 w-full">
            {/* Top Row - 2 boxes */}
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {/* Box 1 */}
              <div 
                ref={addToBentoRefs}
                className="relative w-full h-full aspect-square rounded-2xl overflow-hidden bg-gray-100 group"
              >
                <Image
                  src="/limi_assets/bento-1.jpg"
                  alt="Smart Home Control"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-end p-6">
                  <h3 className="text-xl font-semibold text-white">Smart Home Control</h3>
                </div>
              </div>
              
              {/* Box 2 */}
              <div 
                ref={addToBentoRefs}
                className="relative w-full h-full aspect-square rounded-2xl overflow-hidden bg-gray-100 group"
              >
                <Image
                  src="/limi_assets/bento-2.jpg"
                  alt="Voice Commands"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-end p-6">
                  <h3 className="text-xl font-semibold text-white">Voice Commands</h3>
                </div>
              </div>
            </div>
            
            {/* Bottom Row - 1 box */}
            <div 
              ref={addToBentoRefs}
              className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden bg-gray-100 group col-span-2"
            >
              <Image
                src="/limi_assets/bento-3.jpg"
                alt="Energy Efficiency"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 flex items-end p-6">
                <h3 className="text-xl font-semibold text-white">Energy Efficiency</h3>
              </div>
            </div>
          </div>
          
          {/* Right Side - 1 tall box */}
          <div 
            ref={addToBentoRefs}
            className="relative w-full h-full lg:col-span-4 aspect-square lg:aspect-auto lg:row-span-2 rounded-2xl overflow-hidden bg-gray-100 group"
          >
            <Image
              src="/limi_assets/bento-4.jpg"
              alt="Smart Security"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Smart Security</h3>
                <p className="text-gray-200">24/7 monitoring and intelligent alerts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bento;
