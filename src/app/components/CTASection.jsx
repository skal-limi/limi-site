"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function CTASection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const elements = sectionRef.current.querySelectorAll(".cta-animate");
        gsap.set(elements, { opacity: 0, y: 20 });
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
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
    <section
      ref={sectionRef}
      className="bg-black py-32 md:py-40 lg:py-48 border-t border-white/5"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2
          className="cta-animate font-amenti font-medium text-white mb-6"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
        >
          Let&apos;s Build the Future Together
        </h2>
        <p className="cta-animate text-[#A0A0A0] text-lg mb-10 max-w-xl mx-auto">
          Whether you&apos;re a partner, investor, or innovator — we&apos;d love to hear
          from you.
        </p>
        <Link
          href="/contact"
          className="cta-animate inline-block px-8 py-3 border border-white/20 text-white text-sm tracking-wide rounded-full hover:bg-white hover:text-black transition-all duration-400"
        >
          Get in Touch
        </Link>
      </div>
    </section>
  );
}
