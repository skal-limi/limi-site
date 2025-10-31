"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import AOS from "aos";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function ModularHeroSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const headingTitleRef = useRef(null);
  const paragraph1Ref = useRef(null);
  const paragraph2Ref = useRef(null);
  const videoRef = useRef(null);
  const stepsRef = useRef([]);
  const videoContainerRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
      offset: 100,
    });
  }, []);


  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text for more dynamic animations
      const splitHeading = new SplitText(headingRef.current, { type: "lines,words,chars" });
      const splitParagraph1 = new SplitText(paragraph1Ref.current, { type: "lines,words" });
      const splitParagraph2 = new SplitText(paragraph2Ref.current, { type: "lines,words" });

      // Animate heading with character stagger
      gsap.from(splitHeading.chars, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "back.out(1.7)",
        stagger: 0.02,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });

      // Animate first paragraph witgit 
      gsap.from(splitParagraph1.words, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.03,
        scrollTrigger: {
          trigger: paragraph1Ref.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // Animate second paragraph with word stagger
      gsap.from(splitParagraph2.words, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.02,
        delay: 0.3,
        scrollTrigger: {
          trigger: paragraph2Ref.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // Parallax effect for video container
      if (videoContainerRef.current) {
        gsap.to(videoContainerRef.current, {
          y: (i, target) => -20 - (window.innerHeight - target.getBoundingClientRect().top) * 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: videoContainerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      }

      // Animate video with scale effect
      gsap.from(videoRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: videoRef.current,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });

      // Animate section heading
      if (headingTitleRef.current) {
        gsap.fromTo(headingTitleRef.current, 
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingTitleRef.current,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      }

      // Animate steps with stagger
      if (stepsRef.current.length > 0) {
        stepsRef.current.forEach((step, index) => {
          gsap.from(step, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: step,
              start: "top 90%",
              toggleActions: "play none none none"
            }
          });
        });
      }

      // Add hover effects to interactive elements
      const interactiveElements = document.querySelectorAll('.interactive-element');
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          gsap.to(el, { 
            y: -5, 
            duration: 0.3,
            ease: "power2.out"
          });
        });
        el.addEventListener('mouseleave', () => {
          gsap.to(el, { 
            y: 0, 
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });

    }, sectionRef);

    return () => {
      if (ctx.revert) ctx.revert();
      // Cleanup event listeners
      const interactiveElements = document.querySelectorAll('.interactive-element');
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', () => {});
        el.removeEventListener('mouseleave', () => {});
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative text-white min-h-screen flex flex-col bg-black"
    >
      {/* Centered Heading */}
      <div className="w-full  mb-12 text-center pt-12 lg:pt-16 px-4">
        <h1
          ref={headingRef}
          data-aos="zoom-in"
          className={[
            "text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight text-white",
            "font-amenti font-normal",
            "leading-[1.1] tracking-[-0.02em]",
            "mx-auto max-w-4xl",
          ].join(" ")}
        >
          <span className="text-[#50C878]">Modular AI</span> Infrastructure
        </h1>
      </div>

      <div className="flex flex-col flex-1 relative">
        {/* Centered Video Section */}
        <div
          ref={videoRef}
          className="relative px-4 bg-black flex items-center justify-center overflow-hidden w-full min-h-[180px] max-h-[300px] lg:h-[60vh] lg:min-h-[400px] lg:max-h-[600px]"
        >
          <div className="relative w-full h-full flex items-center justify-center">
           <video
  ref={videoRef}
  muted
  playsInline
  autoPlay
  loop
  preload="auto"
  className="w-full h-full"
  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
  webkit-playsinline="true"
  x-webkit-airplay="allow"
  x5-video-player-type="h5"
  x5-video-player-fullscreen="true"
  x5-video-orientation="portraint"
  onLoadedMetadata={(e) => {
    // Force play on iOS
    const video = e.target;
    const playPromise = video.play();
    
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        // Auto-play was prevented
        video.muted = true;
        video.play().catch(e => console.log('Autoplay failed:', e));
      });
    }
  }}
>
  {/* H.264 - Most compatible format */}
  <source 
    src="/limiFinal/hub-mobile-new.mp4" 
    type="video/mp4" 
  />
  
  {/* HEVC for devices that support it */}
  <source 
    src="/limiFinal/hub-mobile-new.mp4" 
    type="video/mp4; codecs=hvc1" 
  />
  
  {/* Mobile-specific version */}
  <source 
    src="/limiFinal/mob-3label.m4v" 
    type="video/mp4" 
    media="(max-width: 767px)" 
  />
  
  Your browser does not support the video tag.
</video>
          </div>
        </div>

        {/* Text Content Below Video - Centered */}
        <div 
        ref={videoContainerRef}
        className="relative z-10 mt-12 w-full flex justify-center pb-8 lg:pb-16 bg-black overflow-hidden"
      >
          <div className="max-w-4xl px-4 w-full text-center space-y-8">
            <p
              ref={paragraph1Ref}
              data-aos="zoom-in"
              className={[
                "text-xl sm:text-2xl md:text-3xl leading-relaxed text-white/90",
                "font-poppins font-medium",
              ].join(" ")}
            >
              Every LIMI Hub installs using the most universal access point in
              every room — the{" "}
              <span className="text-[#50C878] font-semibold text-2xl sm:text-3xl md:text-4xl">
                light
              </span>
              .
            </p>

            <p
              ref={paragraph2Ref}
              data-aos="zoom-in"
              className={[
                "text-lg sm:text-xl md:text-2xl font-light leading-relaxed text-white/80",
                "font-poppins",
              ].join(" ")}
            >
              From there, you can add or replace modules to evolve your space.
            </p>
          </div>
        </div>
      </div>

      {/* Plug, Play, and Create Section */}
      <div className="w-full mt-8 bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-16 relative">
            <h2
              ref={el => { if (el) headingTitleRef.current = el; }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mb-6 inline-block will-change-transform"
              style={{
                fontFamily: "var(--font-amenti), serif",
                transform: 'translateZ(0)' // Forces hardware acceleration
              }}
            >
              Plug. Play. Interact.
            </h2>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Step 01 */}
            <div className="text-center">
              
              <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/limiai/01_Compressed.m4v" type="video/mp4" />
                  <source src="/limiai/step1.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="mb-2">
                <span
                  data-aos="zoom-in"
                  className="text-sm font-semibold text-black/60 tracking-widest uppercase"
                >
                  STEP 01
                </span>
              </div>
              <h3
                data-aos="zoom-in"
                className="text-2xl font-bold text-black mb-4"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Plug into Power
              </h3>
              <p
                data-aos="zoom-in"
                className="text-black/80 leading-relaxed"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Mount the intelligent base unit to your ceiling. Zero-config
                installation with built-in power management.
              </p>
            </div>

            {/* Step 02 */}
            <div className="text-center">
            
              <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/limiai/02_Compressed.m4v" type="video/mp4" />
                  <source src="/limiai/step2.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="mb-2">
                <span
                  data-aos="zoom-in"
                  className="text-sm font-semibold text-black/60 tracking-widest uppercase"
                >
                  STEP 02
                </span>
              </div>
              <h3
                data-aos="zoom-in"
                className="text-2xl font-bold text-black mb-4"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Snap in the Module
              </h3>
              <p
                data-aos="zoom-in"
                className="text-black/80 leading-relaxed"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Choose your module — light, sense, interact or vision — and
                click it into place.
              </p>
            </div>

            {/* Step 03 */}
            <div className="text-center">
             
              <div className="mb-6 aspect-video bg-gray-800 rounded-lg overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/limiai/03_step.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="mb-2">
                <span
                  data-aos="zoom-in"
                  className="text-sm font-semibold text-black/60 tracking-widest uppercase"
                >
                  STEP 03
                </span>
              </div>
              <h3
                data-aos="zoom-in"
                className="text-2xl font-bold text-black mb-4"
                style={{ fontFamily: "Poppins, sans-serif" }}

              >
                The Ambient AI Activates
              </h3>
              <p
                data-aos="zoom-in"
                className="text-black/80 leading-relaxed"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Your space comes to life with ambient intelligence that learns
                and adapts to you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
