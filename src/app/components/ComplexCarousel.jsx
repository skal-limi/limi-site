'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';

const cards = [
  { id: "c1", title: "Hospitality", sub: "Guest experiences that adapt in real time — no apps, no friction.", img: "/carouselimages/hospitality.webp", alt: "Luxury hotel lobby with ambient lighting" },
  { id: "c2", title: "Senior Care", sub: "Ambient monitoring with complete privacy. No cameras. No compromise.", img: "/carouselimages/seniorcare.webp", alt: "Elderly care facility with ambient monitoring" },
  { id: "c3", title: "Real Estate", sub: "Spaces that think — optimizing energy, comfort, and value autonomously.", img: "/carouselimages/realestate.webp", alt: "Modern office building with smart lighting" },
  { id: "c4", title: "Retail", sub: "Environments that respond to presence and flow — invisibly.", img: "/carouselimages/retail.webp", alt: "Retail store with responsive lighting" },
  { id: "c5", title: "Advanced Homes", sub: "Your home, your AI. Fully private, fully customizable, fully yours.", img: "/carouselimages/advancehome.webp", alt: "Modern smart home with ambient intelligence" }
];

export default function ComplexCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const headerRef = useRef(null);

  // Top-to-bottom animation for header text
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (headerRef.current) {
      // Set initial state
      gsap.set(headerRef.current, { opacity: 0, y: -50 });
      
      // Create timeline for animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none play"
        }
      });
      
      // Animate from top to bottom
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out"
      });
    }
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Replace media queries with ResizeObserver
  useEffect(() => {
    if (!viewportRef.current || !trackRef.current) return;

    const el = viewportRef.current;
    const track = trackRef.current;

    const compute = () => {
      // get card width from first child
      const firstChild = track.children[0];
      const cardWidth = firstChild?.offsetWidth || 300;

      // read gap from computed style on track (fallback 24px)
      const gapPx =
        parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '24') || 24;

      const vw = el.clientWidth;
      // how many full cards can fit? clamp 1..3
      const count = Math.max(
        1,
        Math.min(3, Math.floor((vw + gapPx) / (cardWidth + gapPx)))
      );
      setVisibleCount(count);

      // clamp index and snap position (no animation)
      const maxIdx = Math.max(0, cards.length - count);
      setCurrentIndex((prev) => {
        const clamped = Math.min(prev, maxIdx);
        const offset = clamped * (cardWidth + gapPx) * -1;
        gsap.killTweensOf(track);
        gsap.set(track, { x: offset });
        return clamped;
      });
    };

    const ro = new ResizeObserver(compute);
    ro.observe(el);
    // also recompute after images/fonts settle
    const t = setTimeout(compute, 0);

    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, []);

  const maxIndex = Math.max(0, cards.length - visibleCount);

  const atStart = currentIndex <= 0;
  const atEnd = currentIndex >= maxIndex;

  // Pixel-based animation only (no inline translateX%)
  const animateToIndex = useCallback((targetIndex, { duration = 0.6 } = {}) => {
    if (!trackRef.current || isAnimating) return;

    const firstChild = trackRef.current.children[0];
    if (!firstChild) return;

    const cardWidth = firstChild.offsetWidth || 0;
    const gap = 24; // gap-6
    const offset = targetIndex * (cardWidth + gap) * -1;

    // Kill any existing animations on this element
    gsap.killTweensOf(trackRef.current);

    // Set initial state
    gsap.set(trackRef.current, { willChange: 'transform' });

    // Start animation
    setIsAnimating(true);

    gsap.to(trackRef.current, {
      x: offset,
      duration,
      ease: 'sine.inOut',
      overwrite: 'auto',
      onStart: () => {
        // Disable pointer events during animation
        trackRef.current.style.pointerEvents = 'none';
      },
      onComplete: () => {
        // Re-enable pointer events and cleanup
        trackRef.current.style.pointerEvents = 'auto';
        gsap.set(trackRef.current, { clearProps: 'willChange' });
        setIsAnimating(false);
      }
    });
  }, [isAnimating]);

  const goToNext = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isAnimating || atEnd) return;

    const nextIndex = Math.min(currentIndex + visibleCount, maxIndex);
    setCurrentIndex(nextIndex);

    requestAnimationFrame(() => {
      animateToIndex(nextIndex);
    });
  }, [isAnimating, atEnd, currentIndex, visibleCount, maxIndex, animateToIndex]);

  const goToPrev = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isAnimating || atStart) return;

    const prevIndex = Math.max(currentIndex - visibleCount, 0);
    setCurrentIndex(prevIndex);

    requestAnimationFrame(() => {
      animateToIndex(prevIndex);
    });
  }, [isAnimating, atStart, currentIndex, visibleCount, animateToIndex]);

  // Keyboard nav
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);

  // When visibleCount changes (resize), clamp index and reposition with smooth animation
  useEffect(() => {
    const clamped = Math.min(currentIndex, maxIndex);
    setCurrentIndex(clamped);
    if (trackRef.current) {
      const firstChild = trackRef.current.children[0];
      const cardWidth = firstChild?.offsetWidth || 0;
      const gap = 24;
      const offset = clamped * (cardWidth + gap) * -1;
      gsap.killTweensOf(trackRef.current);
      gsap.to(trackRef.current, {
        x: offset,
        duration: 0.3,
        ease: 'sine.out',
        overwrite: 'auto'
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleCount, maxIndex]);

  return (
    <section className="bg-white text-black py-12 sm:py-16 lg:py-20 w-full overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="w-full mb-6">
          <p ref={headerRef} className="text-[1.5rem] sm:text-[2rem] md:text-[2.25rem] lg:text-[3rem] font-[600] text-center">
            Intelligence For Every Space
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Desktop Navigation Buttons (left/right) */}
          <div className="hidden md:block">
            <div className="absolute inset-y-0 left-0 flex items-center -ml-12 lg:-ml-20 z-10">
              <button
                onClick={goToPrev}
                disabled={atStart}
                aria-label="Previous slide"
                className={`p-3 rounded-full transition-all cursor-pointer duration-200 transform active:scale-95 ${
                  atStart
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-800 hover:scale-105 focus:outline-none'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>

            <div className="absolute inset-y-0 right-0 flex items-center -mr-12 lg:-mr-20 z-10">
              <button
                onClick={goToNext}
                disabled={atEnd}
                aria-label="Next slide"
                className={`p-3 rounded-full transition-all cursor-pointer duration-200 transform active:scale-95 ${
                  atEnd
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-800 hover:scale-105 focus:outline-none'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Carousel */}
          <div
            ref={viewportRef}
            className="w-full overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            <div
              ref={trackRef}
              className="flex gap-6 will-change-transform w-max py-4"
            >
              {cards.map((card) => (
                <div key={card.id} className="flex-shrink-0">
                  <div className="relative overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 w-[260px] h-[320px] sm:w-[280px] sm:h-[340px] md:w-[360px] md:h-[450px] lg:w-[400px] lg:h-[450px] rounded-lg">
                    <div className="absolute inset-0 bg-gray-200">
                      <Image
                        src={card.img}
                        alt={card.alt}
                        fill
                        className="object-cover w-full h-full"
                        sizes="(max-width: 640px) 260px, (max-width: 768px) 280px, (max-width: 1024px) 360px, 400px"
                        priority={card.id === "c1"}
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 pb-8 pt-8 bg-gradient-to-t from-black/95 via-black/85 to-transparent">
                      <div className="inline-block text-white py-1.5 rounded-md shadow-md">
                        <p className="text-lg sm:text-xl font-bold">{card.title}</p>
                      </div>
                      <p className="text-white/90 text-xs sm:text-sm">{card.sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* A11y live region */}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {`Slide ${Math.min(currentIndex + 1, cards.length)} of ${cards.length}`}
            </div>
          </div>

          {/* Mobile Navigation Buttons (below carousel) */}
          <div className="mt-4 flex items-center justify-center gap-6 md:hidden">
            <button
              onClick={goToPrev}
              disabled={atStart}
              aria-label="Previous slide"
              className={`p-2 rounded-full border transition-all duration-200 transform active:scale-95 ${
                atStart
                  ? 'text-gray-400 border-gray-200 cursor-not-allowed'
                  : 'text-gray-800 border-gray-300 hover:scale-105'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={goToNext}
              disabled={atEnd}
              aria-label="Next slide"
              className={`p-2 rounded-full border transition-all duration-200 transform active:scale-95 ${
                atEnd
                  ? 'text-gray-400 border-gray-200 cursor-not-allowed'
                  : 'text-gray-800 border-gray-300 hover:scale-105'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
