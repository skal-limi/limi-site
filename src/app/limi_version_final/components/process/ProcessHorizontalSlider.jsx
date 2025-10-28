"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProcessHorizontalSlider = ({ heading = "OUR PROCESS", steps = [] }) => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const slidesRef = useRef([]);
  const headingRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToSlide = useCallback((index) => {
    if (!containerRef.current || !slidesRef.current[index]) return;
    const target = slidesRef.current[index];

    // Because slides are direct children in a horizontal flow,
    // their offsetLeft equals the desired scrollLeft.
    containerRef.current.scrollTo({
      left: target.offsetLeft,
      behavior: "smooth",
    });
    setCurrentSlide(index);
  }, []);

  const goToNext = useCallback(() => {
    if (!steps.length) return;
    const next = (currentSlide + 1) % steps.length;
    scrollToSlide(next);
  }, [currentSlide, steps.length, scrollToSlide]);

  const goToPrev = useCallback(() => {
    if (!steps.length) return;
    const prev = currentSlide === 0 ? steps.length - 1 : currentSlide - 1;
    scrollToSlide(prev);
  }, [currentSlide, steps.length, scrollToSlide]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!headingRef.current) return;
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goToNext, goToPrev, prefersReducedMotion]);

  const renderMedia = (media) => {
    if (!media) return null;
    if (media.type === "image") {
      return (
        <img src={media.src} alt={media.alt || ""} className="w-full h-full object-cover" />
      );
    }
    if (media.type === "video") {
      return (
        <div className="relative w-full h-full overflow-hidden">
          <video
            src={media.src}
            poster={media.poster}
            muted
            playsInline
            loop
            autoPlay
            aria-label={media.alt}
            className="w-full h-full object-cover scale-[1.02] origin-center min-w-full min-h-full"
          />
        </div>
      );
    }
    return null;
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="w-full min-h-[80vh] sm:min-h-[85vh] md:min-h-screen flex items-center px-4 py-8 md:px-8 md:py-12 lg:px-32 lg:py-16 bg-black"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Heading */}
        <h2
          ref={headingRef}
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-center mb-6 sm:mb-8 md:mb-10 tracking-widest leading-tight"
          style={{ fontFamily: "var(--font-amenti), serif" }}
        >
          {heading}
        </h2>

        {/* Scroll Area */}
        <div className="relative w-full">
          <div
            ref={containerRef}
            className={[
              "flex overflow-x-auto snap-x snap-mandatory scroll-smooth",
              "gap-4 sm:gap-5 md:gap-6",
              // hide scrollbar
              "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
              "overflow-y-hidden",
              "w-full",
            ].join(" ")}
          >
            {steps.map((step, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  if (el) slidesRef.current[idx] = el;
                }}
                id={`slide-${idx}`}
                className={[
                  "flex-none snap-center rounded-2xl border border-white/10",
                  "bg-neutral-900/70 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]",
                  "p-4 sm:p-6 md:p-8",
                  "w-[85vw] sm:w-[80vw] md:w-[72vw] lg:w-[65vw]",
                  "h-[360px] sm:h-[420px] md:h-[50vh] lg:h-[420px] min-h-[300px]",
                ].join(" ")}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 h-full">
                  {/* Left */}
                  <div className="flex flex-col justify-center">
                    <h4
                      className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight"
                      style={{ fontFamily: "var(--font-amenti), serif" }}
                    >
                      {step.stepLabel}
                    </h4>
                    <h3
                      className="text-lg sm:text-2xl md:text-3xl font-bold text-white/90 mt-2 leading-snug"
                      style={{ fontFamily: "var(--font-amenti), serif" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="mt-6 text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed opacity-90 max-w-[42rem]"
                      style={{
                        fontFamily:
                          "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                      }}
                    >
                      {step.paragraph}
                    </p>
                  </div>

                  {/* Right */}
                  <div className="hidden lg:flex w-full h-full">
                    <div className="relative w-full h-full overflow-hidden rounded-3xl">
                      <div className="relative w-full h-full">
                        <div className="absolute inset-0 w-full h-full overflow-hidden">
                          {renderMedia(step.media)}
                        </div>
                        {/* Curved edge over */}
                        <div
                          className="absolute inset-y-0 left-0 w-32 bg-black/10 -translate-x-px"
                          style={{
                            clipPath: "polygon(0 0, 100% 30%, 100% 70%, 0 100%)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination + Arrows */}
        <div className="flex justify-center items-center mt-8 gap-6">
          <div className="flex gap-3">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToSlide(index)}
                className={[
                  "w-2 h-2 rounded-full transition-all duration-300",
                  currentSlide === index
                    ? "bg-white scale-125"
                    : "bg-white/30 hover:bg-white/50",
                ].join(" ")}
                aria-label={`Go to step ${index + 1}`}
                aria-current={currentSlide === index ? "true" : "false"}
              />
            ))}
          </div>

          {steps.length > 1 && (
            <div className="flex gap-2 ml-4">
              <button
                onClick={goToPrev}
                aria-label="Previous step"
                className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full grid place-items-center transition-all duration-300"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={goToNext}
                aria-label="Next step"
                className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full grid place-items-center transition-all duration-300"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProcessHorizontalSlider;
