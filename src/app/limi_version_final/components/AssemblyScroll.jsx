'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiCube, HiOutlineWifi, HiLightningBolt, HiCog } from 'react-icons/hi';
import { HiOutlineLightBulb, HiHome, HiDesktopComputer } from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

const AssemblyScroll = () => {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const card4Ref = useRef(null);
  const [mounted, setMounted] = useState(false);

  const steps = [
    {
      id: 1,
      title: 'Ceiling',
      description: 'Install the ceiling base and connect the main modules for full spatial coverage and ambient control.',
      icon: HiCube,
      color: '#19b576',
      image: '/light-images/light-ceiling.webP',
      size: 'large' // Takes 2 columns
    },
    {
      id: 2,
      title: 'Wall',
      description: 'Mount the wall unit securely to enhance your ambient lighting experience and add vertical illumination dynamics.',
      icon: HiOutlineLightBulb,
      color: '#19b576',
      image: '/light-images/light-wall.webP',
      size: 'medium' // Takes 1 col
    },
    {
      id: 3,
      title: 'Floor',
      description: 'Position the floor lamp or standing unit to complement the lighting environment and balance spatial tone.',
      icon: HiHome,
      color: '#19b576',
      image: '/light-images/light-floor.webP',
      size: 'medium' // Takes 1 column
    },
    {
      id: 4,
      title: 'Table',
      description: 'Place the table lamp for focused ambient lighting — perfect for workspaces or mood enhancement zones.',
      icon: HiDesktopComputer,
      color: '#19b576',
      image: '/light-images/light-table.webP',
      size: 'large' // Takes 2 columns
    }
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const ctx = gsap.context(() => {
      // Animate header
      gsap.from(headerRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // Animate title
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // Animate description
      gsap.from(descRef.current, {
        opacity: 0,
        y: 15,
        duration: 0.6,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: descRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // Animate cards
      [card1Ref, card2Ref, card3Ref, card4Ref].forEach((ref, index) => {
        if (ref.current) {
          gsap.from(ref.current, {
            opacity: 0,
            y: 30,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          });

          // Add hover effect
          ref.current.addEventListener('mouseenter', () => {
            gsap.to(ref.current, { scale: 1.02, duration: 0.3, ease: "power2.out" });
          });
          ref.current.addEventListener('mouseleave', () => {
            gsap.to(ref.current, { scale: 1, duration: 0.3, ease: "power2.out" });
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [mounted]);

  if (!mounted) return null;

  return (
    <section 
      ref={containerRef}
      className="relative pb-20 pt-24 bg-[#0E0E0D] overflow-hidden"
    >
      <div className="px-6 sm:px-12 lg:px-20 xl:px-32">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-6">
          <div className="relative inline-block">
            <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold text-white mb-4">
              Modular Intelligence for Every Surface
            </h2>
          </div>
          <p ref={descRef} className="text-lg text-white max-w-2xl mx-auto">
            The same modules power every surface — Ceiling, Wall, Floor, Table — connected through the Universal Port.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="space-y-6">
          {/* First Row - Ceiling and Floor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div 
              ref={card1Ref}
              className="relative rounded-2xl overflow-hidden transition-all duration-300 group cursor-pointer h-[26rem] md:h-[32rem]"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img
                  src={steps[0].image}
                  alt={steps[0].title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                {/* Background gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 drop-shadow-lg">
                    {steps[0].title}
                  </h3>
                  
                  <p className="text-white/90 text-sm leading-relaxed drop-shadow-md">
                    {steps[0].description}
                  </p>
                </div>

                {/* Hover Indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M12 5v.01M12 19v.01M12 12h.01" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div 
              ref={card2Ref}
              className="relative rounded-2xl overflow-hidden transition-all duration-300 group cursor-pointer h-[26rem] md:h-[32rem]"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img
                  src={steps[2].image}
                  alt={steps[2].title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                {/* Background gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 drop-shadow-lg">
                    {steps[2].title}
                  </h3>
                  
                  <p className="text-white/90 text-sm leading-relaxed drop-shadow-md">
                    {steps[2].description}
                  </p>
                </div>

                {/* Hover Indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M12 5v.01M12 19v.01M12 12h.01" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Second Row - Wall and Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div 
              ref={card3Ref}
              className="relative rounded-2xl overflow-hidden transition-all duration-300 group cursor-pointer h-96 md:h-[28rem]"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img
                  src={steps[1].image}
                  alt={steps[1].title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                {/* Background gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 drop-shadow-lg">
                    {steps[1].title}
                  </h3>
                  
                  <p className="text-white/90 text-sm leading-relaxed drop-shadow-md">
                    {steps[1].description}
                  </p>
                </div>

                {/* Hover Indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M12 5v.01M12 19v.01M12 12h.01" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div 
              ref={card4Ref}
              className="relative rounded-2xl overflow-hidden transition-all duration-300 group cursor-pointer h-96 md:h-[28rem]"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img
                  src={steps[3].image}
                  alt={steps[3].title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                {/* Background gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 drop-shadow-lg">
                    {steps[3].title}
                  </h3>
                  
                  <p className="text-white/90 text-sm leading-relaxed drop-shadow-md">
                    {steps[3].description}
                  </p>
                </div>

                {/* Hover Indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M12 5v.01M12 19v.01M12 12h.01" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AssemblyScroll;