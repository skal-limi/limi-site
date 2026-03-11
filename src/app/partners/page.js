"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";

const MinimalFooter = dynamic(() => import("@/app/components/MinimalFooter"));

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

export default function PartnersPage() {
  useEffect(() => {
    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const reveals = document.querySelectorAll(".partner-reveal");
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
      <section className="h-[60vh] min-h-[450px] flex items-center justify-center">
        <div className="text-center px-6 pt-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
            Partnerships
          </p>
          <h1
            className="font-amenti font-medium text-white mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            Build With Us
          </h1>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Join us in building the future of physical AI — modular, private,
            and completely in your control.
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-[#0A0A0A] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="partner-reveal font-amenti font-medium text-white text-center mb-16"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
          >
            Industries We Serve
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <div
                key={i}
                className="partner-reveal group relative overflow-hidden rounded-xl"
                style={{ aspectRatio: "3/4" }}
              >
                <Image
                  src={ind.image}
                  alt={ind.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-amenti text-xl font-medium text-white mb-2">
                    {ind.name}
                  </h3>
                  <p className="text-white/60 text-sm">{ind.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className="partner-reveal font-amenti font-medium text-white mb-6"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
          >
            Ready to Partner?
          </h2>
          <p className="partner-reveal text-[#A0A0A0] mb-10 max-w-xl mx-auto">
            Whether you&apos;re in hospitality, healthcare, real estate, or residential
            development — let&apos;s explore how LIMI can transform your spaces.
          </p>
          <Link
            href="/contact"
            className="partner-reveal inline-block px-8 py-3 border border-white/20 text-white text-sm tracking-wide rounded-full hover:bg-white hover:text-black transition-all duration-400"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
