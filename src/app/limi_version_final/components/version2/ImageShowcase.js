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
              src="/version2/section_2.png" // Update this path to your actual image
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
              <p className={`mb-4 text-2xl font-bold md:text-3xl lg:text-4xl ${hasEnteredView ? 'animate-text-drop animate-delay-200' : 'opacity-0'}`}>
                AI That Disappears Into Your World
              </p>
              <p className={`mb-12 text-base leading-relaxed md:text-xl ${hasEnteredView ? 'animate-text-drop animate-delay-400' : 'opacity-0'}`}>
                No screens. No intrusion. Just intelligence woven into<br />
                the surfaces around you — present when you need it, invisible when you don't.
              </p>
              <a 
                href="#complex-carousel" 
              className="inline-block rounded-md px-4 mb-10 py-1 border-2 border-white/85 text-white font-medium hover:bg-white hover:text-black transition-colors duration-300"
        >
                See It In Action
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageShowcase;
