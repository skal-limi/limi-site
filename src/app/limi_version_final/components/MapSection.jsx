"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const locations = [
  { 
    id: 1, 
    top: '33%', 
    left: '47%', 
    city: 'Ireland',
    labelPosition: 'left',
    labelOffset: '-6rem',
    dotColor: 'bg-green-400'
  },
  { 
    id: 2, 
    top: '32%', 
    left: '48.5%', 
    city: 'UK',
    labelPosition: 'right',
    labelOffset: '6rem',
    dotColor: 'bg-green-400'
  },
  { 
    id: 3, 
    top: '50%', 
    left: '60%', 
    city: 'Dubai',
    labelPosition: 'bottom',
    labelOffset: '2.5rem',
    dotColor: 'bg-green-400'
  },
];

const MapSection = () => {
  const sectionRef = useRef(null);
  const heading1Ref = useRef(null);
  const heading2Ref = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate first heading
      gsap.fromTo(heading1Ref.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate text
      gsap.fromTo(textRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate button
      gsap.fromTo(buttonRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate map
      gsap.fromTo(mapRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mapRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate location markers with stagger
      gsap.fromTo(markersRef.current,
        { opacity: 0, scale: 0, y: -30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: mapRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-black text-white sm:py-20 py-20">
      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 mb-0 sm:mb-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Gradient Text */}
          <div className="space-y-1">
            <h2
              ref={heading1Ref}
              style={{ 
                fontFamily: "var(--font-amenti), serif",
                lineHeight: '1.1'
              }} 
              className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent pb-1"
            >
              Launching Soon
            </h2>
            <h2
              ref={heading2Ref}
              style={{ 
                fontFamily: "var(--font-amenti), serif",
                lineHeight: '1.1'
              }} 
              className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent pt-1"
            >
              in Key Regions
            </h2>
          </div>
          
          {/* Right Side - Text & CTA */}
          <div className="space-y-6">
            <p ref={textRef} className="text-xl text-gray-300 max-w-md">
              We're installing Limi AI across early partner properties. Watch for upcoming launches and reach out to join our first deployments.
            </p>
            <div ref={buttonRef}>
            <Button as="a" href="#learn-more" variant="secondary" className="group flex items-center gap-2">
              <span className="text-lg font-medium">Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div ref={mapRef} className="relative w-full h-[60vh] lg:h-[80vh]">
        {/* World Map */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/limiFinal/world_map.png"
            alt="World Map"
            fill
            className="object-contain"
            priority
          />
        </div>
        
        {/* Location Markers */}
        {locations.map((location, index) => (
          <div
            key={location.id}
            ref={el => markersRef.current[index] = el}
            className="absolute"
            style={{
              top: location.top,
              left: location.left,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="relative">
              {/* Pulsing Dot */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Outer pulsing ring */}
                <div className={`absolute w-6 h-6 rounded-full ${location.dotColor}/20 animate-ping`}></div>
                {/* Outline ring */}
                <div className={`absolute w-5 h-5 rounded-full border-2 ${location.dotColor} flex items-center justify-center`}>
                  {/* Inner pulsing dot */}
                  <div className={`w-2 h-2 ${location.dotColor} rounded-full`}></div>
                </div>
              </div>
              
              {/* City Label with Launching Soon */}
              <div 
                className={`absolute whitespace-nowrap ${
                  location.labelPosition === 'left' 
                    ? 'right-full' 
                    : location.labelPosition === 'right' 
                      ? 'left-full' 
                      : 'top-full left-1/2' // bottom
                }`}
                style={{
                  transform: location.labelPosition === 'left' 
                    ? 'translate(-1.5rem, -50%)' 
                    : location.labelPosition === 'right' 
                      ? 'translate(1.5rem, -50%)' 
                      : 'translate(-50%, 1rem)'
                }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-lg -z-10 w-[calc(100%+1.5rem)] h-[calc(100%+0.75rem)] -left-3 -top-1.5"></div>
                  <div className="px-4 py-1.5">
                    <div className="text-sm font-medium text-white">{location.city}</div>
                    <div className="text-xs text-gray-300">Launching Soon</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MapSection;
