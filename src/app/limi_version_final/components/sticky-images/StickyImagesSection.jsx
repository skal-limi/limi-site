"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "../../lib/gsapConfig";
import Image from "next/image";

export default function StickyImagesSection() {
  // Refs for all 8 images
  const imageRefs = Array(8).fill(0).map(() => useRef(null));
  const [imageRef1, imageRef2, imageRef3, imageRef4, imageRef5, imageRef6, imageRef7, imageRef8] = imageRefs;
  const heroImageRef = useRef(null);

  useEffect(() => {
    const images = imageRefs.map(ref => ref.current);
    const heroImg = heroImageRef.current;

    if (images.some(img => !img) || !heroImg) return;

    // Set initial state - small images hidden below
    gsap.set(images, {
      y: 200,
      opacity: 0,
      scale: 0.8,
    });

    // Set initial state - large hero image hidden
    gsap.set(heroImg, {
      opacity: 0,
      scale: 0.8,
    });

    // Create timeline with scroll-synced stagger animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: images[0].closest('section'),
        start: "top top",
        end: "bottom top",
        scrub: 1, // Smooth scroll sync
        markers: false,
      },
    });

    // Stagger animations - each image animates in sequence with reduced delay
    images.forEach((img, index) => {
      tl.to(img, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "power2.out",
      }, index === 0 ? 0 : `+=0.5`); // Reduced delay between animations
    });

    // Fade out all small images - move up and fade
    tl.to(images, {
      y: -200,
      opacity: 0,
      scale: 0.8,
      duration: 1.5,
      ease: "power2.in",
      stagger: 0.05, // Reduced stagger for smoother effect
    }, "+=0.5") // Reduced delay before fade out starts
    
    // Large hero image appears
    .to(heroImg, {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: "power2.out",
    }, "-=0.5"); // Slight overlap with fade out

    return () => {
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
      tl.kill();
    };
  }, []);

  return (
    <section className="relative w-full h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Title */}
      <div className="text-center z-10">
        <h2 className="text-8xl md:text-9xl font-bold text-white">
          LIMI AI
        </h2>
        <p className="text-xl md:text-2xl text-white/80 mt-4 font-light">
          The Future of Intelligent Sensing
        </p>
      </div>

      {/* Image 1-4 - Original positions with updated refs */}
      <div
        ref={imageRef1}
        className="absolute top-[15%] left-[5%] z-20"
        style={{ width: "180px", height: "270px" }}
      >
        <Image
          src="/limiFinal/ganda1.png"
          alt="Sensor 1"
          fill
          className="object-cover rounded-2xl shadow-2xl"
          unoptimized
        />
      </div>

      <div
        ref={imageRef2}
        className="absolute bottom-[10%] left-[20%] z-20"
        style={{ width: "330px", height: "320px" }}
      >
        <Image
          src="/sensors/sens1.png"
          alt="Sensor 2"
          fill
          className="object-cover rounded-2xl shadow-2xl"
          unoptimized
        />
      </div>

      <div
        ref={imageRef3}
        className="absolute top-[20%] right-[30%] z-20"
        style={{ width: "220px", height: "300px" }}
      >
        <Image
          src="/limiFinal/ganda3.png"
          alt="Sensor 3"
          fill
          className="object-cover rounded-2xl shadow-2xl"
          unoptimized
        />
      </div>

      <div
        ref={imageRef4}
        className="absolute bottom-[15%] right-[10%] z-20"
        style={{ width: "330px", height: "340px" }}
      >
        <Image
          src="/sensors/sens2.png"
          alt="Sensor 4"
          fill
          className="object-cover rounded-2xl shadow-2xl"
          unoptimized
        />
      </div>

      {/* New Images 5-8 */}
      <div
        ref={imageRef5}
        className="absolute top-[9%] left-[25%] z-20"
        style={{ width: "330px", height: "250px" }}
      >
        <Image
          src="/sensors/sens3.png"
          alt="Sensor 5"
          fill
          className="object-cover rounded-2xl shadow-2xl"
          unoptimized
        />
      </div>

      <div
        ref={imageRef6}
        className="absolute top-[35%] left-[10%] z-20"
        style={{ width: "330px", height: "280px" }}
      >
        <Image
          src="/limiFinal/ganda2.png"
          alt="Sensor 6"
          fill
          className="object-cover rounded-2xl shadow-2xl"
          unoptimized
        />
      </div>

      <div
        ref={imageRef7}
        className="absolute top-[10%] right-[4%] z-20"
        style={{ width: "330px", height: "310px" }}
      >
        <Image
          src="/sensors/sens4.png"
          alt="Sensor 7"
          fill
          className="object-cover rounded-2xl shadow-2xl"
          unoptimized
        />
      </div>

      <div
        ref={imageRef8}
        className="absolute bottom-[5%] right-[40%] z-20"
        style={{ width: "240px", height: "290px" }}
      >
        <Image
          src="/limiFinal/ganda4.png"
          alt="Sensor 8"
          fill
          className="object-cover rounded-2xl shadow-2xl"
          unoptimized
        />
      </div>

      {/* Large Hero Image (80vw x 80vh) */}
      <div
        ref={heroImageRef}
        className="absolute inset-0 flex items-center justify-center z-30"
      >
        <div className="relative" style={{ width: "80vw", height: "80vh" }}>
          <Image
            src="/limiFinal/heronewganda.png"
            alt="LIMI AI Hero"
            fill
            className="object-cover rounded-3xl shadow-2xl"
            priority
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
