"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

const MinimalFooter = dynamic(() => import("@/app/components/MinimalFooter"));

export default function AboutPage() {
  useEffect(() => {
    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const reveals = document.querySelectorAll(".about-reveal");
        reveals.forEach((el) => {
          gsap.set(el, { opacity: 0, y: 30 });
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
      });
    };
    init();
    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div className="bg-black min-h-screen">
      {/* Hero */}
      <section className="h-[60vh] min-h-[450px] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] to-black" />
        {/* Subtle gradient orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#98CCA5]/5 blur-[120px]" />
        <div className="relative z-10 text-center px-6 pt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
            About
          </p>
          <h1
            className="font-amenti font-medium text-white"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            We&apos;re Building the Infrastructure
            <br />
            for Physical AI
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="about-reveal font-amenti text-2xl md:text-3xl font-medium text-white mb-8">
            Our Story
          </h2>
          <div className="about-reveal space-y-6 text-[#A0A0A0] leading-relaxed">
            <p>
              LIMI began with a simple observation: the spaces we live and work in are disconnected from the intelligence that could make them extraordinary. Screens dominate our interaction with technology, yet the physical world around us remains passive.
            </p>
            <p>
              We set out to change that. Starting with lighting — because every space already has it — we built a modular AI platform that embeds intelligence directly into surfaces. No screens. No cameras. No cloud dependency. Just ambient intelligence that responds to you, learns from you, and stays completely private.
            </p>
            <p>
              Today, LIMI is the world&apos;s first modular physical AI infrastructure. Three interchangeable modules — Base, Light, and Sense — snap into any surface and give you complete control over how your space thinks, feels, and responds. It&apos;s your infrastructure. Your rules.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#0A0A0A] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="about-reveal font-amenti font-medium text-white text-center mb-16"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
          >
            What We Believe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Control Belongs to You",
                body: "Your space, your data, your rules. No vendor lock-in. No dependencies.",
              },
              {
                title: "Invisible by Design",
                body: "Technology should enhance life without demanding attention. AI that disappears into your world.",
              },
              {
                title: "Privacy Is Non-Negotiable",
                body: "Local processing. Zero data collection. Your space answers only to you.",
              },
              {
                title: "Built to Evolve",
                body: "Modular by nature. Add, swap, or upgrade — LIMI grows with you, never against you.",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="about-reveal p-6 bg-[#111] rounded-xl border border-white/5"
              >
                <h3 className="font-amenti text-lg font-medium text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-[#A0A0A0] text-sm leading-relaxed">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team placeholder */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2
            className="about-reveal font-amenti font-medium text-white mb-4"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
          >
            The Team
          </h2>
          <p className="about-reveal text-[#A0A0A0] max-w-2xl mx-auto">
            The people behind LIMI — building the infrastructure for physical AI
            that puts control back in your hands.
          </p>
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
