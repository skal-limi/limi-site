"use client";

import React, { useEffect, useRef } from "react";

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h9a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0015.75 4.5h-9A2.25 2.25 0 004.5 6.75v10.5A2.25 2.25 0 006.75 19.5z" />
      </svg>
    ),
    title: "Local Processing",
    description: "All computation happens on your network. Nothing leaves your space.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 15.75l2.25-2.25L6 11.25" />
      </svg>
    ),
    title: "No Cloud Required",
    description: "Fully autonomous. No subscriptions, no servers, no dependency.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Zero Data Collection",
    description: "No tracking. No profiles. No data leaves your devices. Ever.",
  },
];

export default function MobileAppSection() {
  const sectionRef = useRef(null);
  const dashboardVideoRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const elements = sectionRef.current.querySelectorAll(".privacy-animate");
        gsap.set(elements, { opacity: 0, y: 30 });
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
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

  // Video play/pause based on visibility
  useEffect(() => {
    const videoEl = dashboardVideoRef.current;
    if (!videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0A0A0A] py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="privacy-animate text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
            Privacy First
          </p>
          <h2
            className="privacy-animate font-amenti font-medium text-white mb-4"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Everything Stays Yours
          </h2>
          <p className="privacy-animate text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Everything runs through the LIMI Hub — processing locally on your
            network, never dependent on the cloud. Your space answers only to you.
          </p>
        </div>

        {/* Dashboard Video */}
        <div className="privacy-animate relative max-w-4xl mx-auto mb-16 md:mb-20">
          <div className="relative rounded-xl overflow-hidden border border-white/5 bg-[#111]">
            <div className="aspect-video">
              <video
                ref={dashboardVideoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              >
                <source src="/limiai/LIMI_AI_Dashboard.webm" type="video/webm" />
                <source src="/limiai/limi-ai-dashboard.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute -inset-px rounded-xl bg-gradient-to-b from-[#98CCA5]/10 to-transparent -z-10 blur-xl" />
        </div>

        {/* Feature Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, i) => (
            <div key={i} className="privacy-animate text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#98CCA5]/10 text-[#98CCA5] mb-4">
                {feature.icon}
              </div>
              <h3 className="font-amenti text-lg font-medium text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-[#A0A0A0] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
