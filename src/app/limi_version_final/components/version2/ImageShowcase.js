'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ImageShowcase = () => {
  const sectionRef = useRef(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasEnteredView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-screen p-0 sm:p-10">
      <style jsx>{`
        @keyframes textDropFromTop {
          from {
            transform: translateY(-140px);
            opacity: 0;
          }
          60% {
            transform: translateY(15px);
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes dropFromTop {
          from {
            transform: translateY(-200px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-text-drop {
          animation: textDropFromTop 1.2s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        
        .animate-drop-top {
          animation: dropFromTop 1.5s ease-out forwards;
        }
        
        .animate-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
        
        .animate-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
        }
        
        .animate-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
        }
      `}</style>
      
      <div className="h-full w-full">
        <div className="relative h-full w-full overflow-hidden">
          {/* Background Image with drop animation */}
          <div className={`absolute inset-0 ${hasEnteredView ? 'animate-drop-top' : 'opacity-0'}`}>
            <Image
              src="/version2/section_2.webp" // Update this path to your actual image
              alt="Spatial AI Showcase"
              fill
              loading="eager"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          
          {/* Text Content with top-to-bottom animation */}
          <div className="relative z-10 flex h-full flex-col pb-[8rem] justify-end p-8 text-white">
            <div className="max-w-4xl">
              <p className={`mb-4 text-3xl font-bold md:text-4xl lg:text-5xl ${hasEnteredView ? 'animate-text-drop animate-delay-200' : 'opacity-0'}`}>
                An Invisible System For Spatial AI
              </p>
              <p className={`mb-12 text-lg leading-relaxed md:text-2xl ${hasEnteredView ? 'animate-text-drop animate-delay-400' : 'opacity-0'}`}>
                Blending cutting-edge technology<br />
                with design seamlessly
              </p>
              <a 
                href="#complex-carousel" 
                className={`inline-flex items-center justify-center rounded-md border-2 border-white px-4 py-1 text-xl font-medium text-white transition-colors hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 cursor-pointer ${hasEnteredView ? 'animate-text-drop animate-delay-600' : 'opacity-0'}`}
              >
                Explore Our Design Series
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageShowcase;
