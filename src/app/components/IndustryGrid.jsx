"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const industries = [
  {
    name: "Hospitality",
    description: "Guest experiences that adapt in real time — no apps, no friction.",
    image: "/carouselimages/hospitality.webp",
  },
  {
    name: "Senior Care",
    description: "Ambient monitoring with complete privacy. No cameras. No compromise.",
    image: "/carouselimages/seniorcare.webp",
  },
  {
    name: "Real Estate",
    description: "Spaces that think — optimizing energy, comfort, and value autonomously.",
    image: "/carouselimages/realestate.webp",
  },
  {
    name: "Retail",
    description: "Environments that respond to presence and flow — invisibly.",
    image: "/carouselimages/retail.webp",
  },
  {
    name: "Advanced Homes",
    description: "Your home, your AI. Fully private, fully customizable, fully yours.",
    image: "/carouselimages/advancehome.webp",
  },
];

export default function IndustryGrid() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const cards = sectionRef.current.querySelectorAll(".industry-card");

      ctx = gsap.context(() => {
        gsap.set(cards, { opacity: 0, y: 30 });
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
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
    <section className="bg-[#0A0A0A] py-24 md:py-32 lg:py-40">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4 text-center">
          Where It Lives
        </p>
        <h2
          className="font-amenti font-medium text-white text-center mb-16 md:mb-20"
          style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
        >
          Intelligence For Every Space
        </h2>

        <div
          ref={sectionRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {industries.map((ind, i) => (
            <div
              key={i}
              className={`industry-card group relative overflow-hidden rounded-xl ${
                i >= 3 ? "sm:col-span-1 lg:col-span-1" : ""
              } ${i === 3 ? "lg:col-start-1" : ""}`}
              style={{ aspectRatio: i < 3 ? "3/4" : "3/4" }}
            >
              <Image
                src={ind.image}
                alt={ind.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-amenti text-xl md:text-2xl font-medium text-white mb-2">
                  {ind.name}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {ind.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
