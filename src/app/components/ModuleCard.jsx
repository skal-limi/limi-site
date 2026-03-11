"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const modules = [
  {
    name: "Base",
    description:
      "The universal mounting system. Ceiling, wall, floor, or table — one platform, every surface.",
    image: "/limiFinal/base-ceiling.png",
  },
  {
    name: "Light",
    description:
      "AI-driven illumination that adapts to you. Color, warmth, and brightness — all autonomous.",
    image: "/limiFinal/light_section_image.png",
  },
  {
    name: "Sense",
    description:
      "Ambient intelligence. Motion, presence, temperature, and air quality — all private, all local.",
    image: "/limiFinal/lightingimage.png",
  },
];

export default function ModuleCards() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const cards = sectionRef.current.querySelectorAll(".module-card");

      ctx = gsap.context(() => {
        gsap.set(cards, { opacity: 0, y: 40 });
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
    <section className="bg-black py-24 md:py-32 lg:py-40">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Label */}
        <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4 text-center">
          The Modules
        </p>
        <h2
          className="font-amenti font-medium text-white text-center mb-16 md:mb-20"
          style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
        >
          Base. Light. Sense.
        </h2>

        {/* Cards Grid */}
        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {modules.map((mod, i) => (
            <div
              key={i}
              className="module-card group relative bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-[#98CCA5]/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={mod.image}
                  alt={mod.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="font-amenti text-2xl font-medium text-white mb-3">
                  {mod.name}
                </h3>
                <p className="text-[#A0A0A0] text-sm leading-relaxed">
                  {mod.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
