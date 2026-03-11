"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";

const MinimalFooter = dynamic(() => import("@/app/components/MinimalFooter"));

const modules = [
  {
    name: "Base Module",
    tagline: "The Foundation",
    description:
      "The universal mounting system that transforms any surface into an AI-ready platform. Ceiling, wall, floor, or table — one standardized connection point for unlimited possibilities.",
    features: [
      "Universal surface compatibility",
      "Power + data in one connection",
      "Tool-free installation",
      "Supports all LIMI modules",
    ],
    image: "/limiFinal/base-ceiling.png",
  },
  {
    name: "Light Module",
    tagline: "Intelligent Illumination",
    description:
      "AI-driven lighting that adapts to you autonomously. Color temperature, brightness, and ambiance — all responding to presence, time, and preference without a single tap.",
    features: [
      "Autonomous color + warmth adaptation",
      "Circadian rhythm alignment",
      "Scene learning over time",
      "Zero-touch operation",
    ],
    image: "/limiFinal/light_section_image.png",
  },
  {
    name: "Sense Module",
    tagline: "Ambient Intelligence",
    description:
      "Environmental awareness without cameras. Motion, presence, temperature, humidity, and air quality — all processed locally with complete privacy.",
    features: [
      "Motion + presence detection",
      "Environmental monitoring",
      "No cameras, no video",
      "100% local processing",
    ],
    image: "/limiFinal/lightingimage.png",
  },
];

const integrations = [
  "Spotify", "Google Home", "Apple HomeKit", "Amazon Alexa",
  "Philips Hue", "Samsung SmartThings", "IFTTT", "Home Assistant",
];

export default function TechnologyPage() {
  const heroRef = useRef(null);

  useEffect(() => {
    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Animate all reveal elements
        const reveals = document.querySelectorAll(".tech-reveal");
        reveals.forEach((el) => {
          gsap.set(el, { opacity: 0, y: 30 });
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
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
      <section ref={heroRef} className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/limiFinal/base_new.png"
            alt="LIMI modular system"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        </div>
        <div className="relative z-10 text-center px-6 pt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
            Technology
          </p>
          <h1
            className="font-amenti font-medium text-white mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            Three Modules. Infinite Possibilities.
          </h1>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            One modular platform that adapts to any space, any surface, any need — entirely in your control.
          </p>
        </div>
      </section>

      {/* Module Deep Dive */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          {modules.map((mod, i) => (
            <div
              key={i}
              className={`tech-reveal flex flex-col ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } items-center gap-12 md:gap-16 ${i > 0 ? "mt-24 md:mt-32" : ""}`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#111] border border-white/5">
                  <Image
                    src={mod.image}
                    alt={mod.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2">
                <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-2">
                  {mod.tagline}
                </p>
                <h2
                  className="font-amenti font-medium text-white mb-4"
                  style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
                >
                  {mod.name}
                </h2>
                <p className="text-[#A0A0A0] leading-relaxed mb-8">
                  {mod.description}
                </p>
                <ul className="space-y-3">
                  {mod.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-white/70 text-sm">
                      <span className="w-1 h-1 rounded-full bg-[#98CCA5]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Integrations */}
      <section className="bg-[#0A0A0A] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="tech-reveal text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
            Ecosystem
          </p>
          <h2
            className="tech-reveal font-amenti font-medium text-white mb-6"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            Connects To Everything. Controlled By You.
          </h2>
          <p className="tech-reveal text-[#A0A0A0] max-w-2xl mx-auto mb-16">
            LIMI integrates with the services you already use — all orchestrated through one private, unified system.
          </p>
          <div className="tech-reveal flex flex-wrap justify-center gap-6">
            {integrations.map((name, i) => (
              <div
                key={i}
                className="px-6 py-3 bg-[#111] rounded-full border border-white/5 text-white/50 text-sm hover:text-white hover:border-[#98CCA5]/30 transition-all duration-300"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className="tech-reveal font-amenti font-medium text-white mb-6"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
          >
            Experience It
          </h2>
          <Link
            href="/contact"
            className="tech-reveal inline-block px-8 py-3 border border-white/20 text-white text-sm tracking-wide rounded-full hover:bg-white hover:text-black transition-all duration-400"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
