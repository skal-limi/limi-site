"use client";

import { useEffect, useRef } from "react";

export default function AnimatedHeading({
  text,
  tag = "h2",
  className = "",
  delay = 0,
  splitChars = false,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        if (splitChars && ref.current) {
          // Character-by-character reveal
          const chars = ref.current.querySelectorAll(".char");
          gsap.set(chars, { opacity: 0, y: 20 });
          gsap.to(chars, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.03,
            ease: "power3.out",
            delay,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              once: true,
            },
          });
        } else {
          gsap.set(ref.current, { opacity: 0, y: 30 });
          gsap.to(ref.current, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            delay,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              once: true,
            },
          });
        }
      });
    };

    init();

    return () => {
      if (ctx) ctx.revert();
    };
  }, [delay, splitChars]);

  const Tag = tag;

  if (splitChars) {
    return (
      <Tag ref={ref} className={`font-amenti font-medium ${className}`}>
        {text.split("").map((char, i) => (
          <span key={i} className="char inline-block" style={{ whiteSpace: char === " " ? "pre" : undefined }}>
            {char}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={`font-amenti font-medium ${className}`}>
      {text}
    </Tag>
  );
}
