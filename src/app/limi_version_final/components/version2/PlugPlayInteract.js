"use client";

import React, { useRef, useEffect } from "react";

const steps = [
  {
    num: "01",
    title: "Mount to Any Surface",
    video: "/limiai/01_Compressed.m4v",
    fallback: "/limiai/step1.mp4",
  },
  {
    num: "02",
    title: "Snap Your Modules",
    video: "/limiai/02_Compressed.m4v",
    fallback: "/limiai/step2.mp4",
  },
  {
    num: "03",
    title: "Your Space Comes Alive",
    video: "/limiai/03_step.mp4",
    fallback: null,
  },
];

const PlugPlayInteract = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Animate heading
        const heading = sectionRef.current.querySelector(".ppi-heading");
        if (heading) {
          gsap.set(heading, { opacity: 0, y: 30 });
          gsap.to(heading, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          });
        }

        // Animate step cards
        const cards = sectionRef.current.querySelectorAll(".step-card");
        gsap.set(cards, { opacity: 0, y: 40 });
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            once: true,
          },
        });
      });
    };

    init();
    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-black py-24 md:py-32 lg:py-40">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
            How It Works
          </p>
          <h2
            className="ppi-heading font-amenti font-medium text-white"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Plug. Play. Interact.
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {steps.map((step, i) => (
            <div key={i} className="step-card text-center">
              {/* Video */}
              <div className="relative aspect-video bg-[#111] rounded-xl overflow-hidden mb-6">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                >
                  <source src={step.video} type="video/mp4" />
                  {step.fallback && (
                    <source src={step.fallback} type="video/mp4" />
                  )}
                </video>
              </div>

              {/* Step Number + Line */}
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="text-[#98CCA5] text-xs tracking-[0.2em] uppercase">
                  Step {step.num}
                </span>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute" />
                )}
              </div>

              {/* Title */}
              <h3 className="font-amenti text-xl md:text-2xl font-medium text-white">
                {step.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Connecting line (desktop only) */}
        <div className="hidden md:flex justify-center mt-12">
          <div className="w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default PlugPlayInteract;
