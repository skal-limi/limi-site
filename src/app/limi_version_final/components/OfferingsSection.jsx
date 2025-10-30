// app/limi_version_final/components/OfferingsSection.jsx
"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const OfferingsSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subheading1Ref = useRef(null);
  const subheading2Ref = useRef(null);
  const topCardsRef = useRef([]);
  const bottomCardsRef = useRef([]);

  const topCards = [
    {
      id: 1,
      title: 'Light Module',
      description: 'Adaptive lighting and ambience.',
      image: '/sensors/sens2.png'
    },
    {
      id: 2,
      title: 'Sense Module',
      description: 'Spatial awareness and environmental analytics.',
      image: '/sensors/sens3.png'
    },
    {
      id: 3,
      title: 'Interact Module',
      description: 'Voice and conversational AI interface.',
      image: '/sensors/sens4.png'
    },
    {
      id: 4,
      title: 'Vision Module',
      description: 'Contextual visual understanding, privacy-aware.',
      image: '/sensors/sens1.png'
    }
  ];

  const bottomCards = [
    {
      id: 1,
      title: 'SL-B Series',
      description: 'Soft sculpted spherical pendants for immersive ambience and cluster compositions. Works with all bases.',
      image: '/engines/engine-ball.jpg'
    },
    {
      id: 2,
      title: 'SL-T Series',
      description: 'Ultra-slim linear fixtures for directional wash and task lighting. Versatile across all bases.',
      image: '/base-images/base-bar.png'
    },
    {
      id: 3,
      title: 'Universal Port',
      description: 'The core click-in power + data interface for every LIMI module.',
      image: '/base-images/base-universal-new.png'
    },
    {
      id: 4,
      title: 'Chandelier Series',
      description: 'Pre-configured multi-pendant layouts for ceiling installations.',
      image: '/engines/engine-chandelier.jpg'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate main heading
      gsap.fromTo(headingRef.current,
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

      // Animate first subheading
      gsap.fromTo(subheading1Ref.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate top cards with stagger
      gsap.fromTo(topCardsRef.current,
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: topCardsRef.current[0],
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate second subheading
      gsap.fromTo(subheading2Ref.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: subheading2Ref.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate bottom cards with stagger
      gsap.fromTo(bottomCardsRef.current,
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: bottomCardsRef.current[0],
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-20 bg-black text-white relative overflow-visible">
      {/* Gradient Background */}
      <div 
        className="absolute top-[-200px] left-0 w-full h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.1) 0%, rgba(0, 0, 0, 0) 70%)',
        }}
      />
      <div className="relative px-6 sm:px-12 lg:px-20 xl:px-32 z-10 pt-4">
        <h2 ref={headingRef} className="text-4xl md:text-5xl font-bold text-center mb-8">
          Current Offering
        </h2>
        <p ref={subheading1Ref} className='text-2xl font-bold mb-4'>Today, you can install</p>
        {/* Top Row - Simple Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

          {topCards.map((card, index) => (
            <div key={card.id} ref={el => topCardsRef.current[index] = el} className="bg-[#121212] rounded-xl overflow-hidden">
              <div className="relative h-[300px] ">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-6 text-white border-t border-gray-800">
                <h3 className="text-xl text-white font-bold mb-2">{card.title}</h3>
                <p className="text-gray-300 ">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
        <p ref={subheading2Ref} className='text-2xl font-bold mb-4'>Design Families</p>

        {/* Bottom Row - Cards with Frosted Glass Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bottomCards.map((card, index) => (
            <div key={card.id} ref={el => bottomCardsRef.current[index] = el} className="relative h-[500px] rounded-xl overflow-hidden  group">
              <div className="absolute h-[500px] inset-0">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-black/40 backdrop-blur-sm h-[170px] flex flex-col">
                <h3 className="text-2xl font-bold mb-2 text-white">{card.title}</h3>
                <p className="text-gray-200">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferingsSection;