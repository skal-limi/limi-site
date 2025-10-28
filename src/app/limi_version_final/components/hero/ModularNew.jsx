"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ModularNew() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paragraph1Ref = useRef(null);
  const paragraph2Ref = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        paragraph1Ref.current,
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
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        paragraph2Ref.current,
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
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        videoRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
   <section
  ref={sectionRef}
  className="relative text-white min-h-screen flex flex-col bg-black"
>
  {/* Centered Heading */}
  <div className="w-full text-center pt-12 lg:pt-16 px-4">
    <h1
      ref={headingRef}
      className={[
        "text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight text-white",
        "font-amenti font-normal",
        "leading-[1.1] tracking-[-0.02em]",
        "mx-auto max-w-4xl"
      ].join(" ")}
    >
      <span className="text-[#50C878]">Modular AI</span> Infrastructure 
    </h1>

    <p className="text-4xl sm:text-5xl">
      All we sense is context.
    </p>
  </div>

  <div className="flex flex-col lg:flex-row flex-1">
    {/* Left Side - Content (40% width) */}
    <div className="relative z-10 w-full lg:w-[40%] flex justify-center p-8 lg:p-16">
     
      <div className="max-w-2xl w-full">
        {/* Rest of your content */}
        <h1 className="mb-8 text-4xl">
         <span className="text-[#50C878]"> LIMI AI</span> is like having a brain for any space.
        </h1>
        <p
          ref={paragraph1Ref}
          className={[
            "text-base sm:text-lg md:text-xl leading-relaxed text-white/90 mb-6",
            "font-poppins font-normal"
          ].join(" ")}
        >
          Every LIMI Hub installs using
          the most universal access point in every room — the light.
        </p>
        <p
          ref={paragraph2Ref}
          className={[
            "text-lg sm:text-xl md:text-2xl font-light leading-relaxed text-white/80",
            "font-poppins",
            "max-w-[32rem]"
          ].join(" ")}
        >
          From there, you can add or replace modules to evolve your space.
        </p>
      </div>
    </div>

    {/* Right Side - Video (60% width) */}
    <div
      ref={videoRef}
      className="w-full lg:w-[60%] relative bg-white flex items-center justify-center overflow-hidden"
      style={{
        height: 'calc(100vh - 200px)',
        minHeight: '500px'
      }}
    >
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-110"
          style={{
            transform: 'scale(1.1)',
            transformOrigin: 'center center'
          }}
        >
          <source src="/limiFinal/finalweb.m4v" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  </div>
</section>
  );
}
