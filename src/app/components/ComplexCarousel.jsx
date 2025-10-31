'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';
import { useMediaQuery } from '../hooks/useMediaQuery';
import Image from 'next/image';

const cards = [
  { id: "c1", title: "Hospitality", sub: "Adaptive lighting and voice concierge experiences.", img: "/carouselimages/hospitality.png", alt: "Luxury hotel lobby with ambient lighting" },
  { id: "c2", title: "Senior Care", sub: "Privacy-first monitoring and frailty alerts.", img: "/carouselimages/seniorcare.png", alt: "Elderly care facility with ambient monitoring" },
  { id: "c3", title: "Real Estate", sub: "Occupancy insight and energy optimization.", img: "/carouselimages/realestate.png", alt: "Modern office building with smart lighting" },
  { id: "c4", title: "Retail", sub: "Dynamic ambience that responds to customer flow.", img: "/carouselimages/retail.png", alt: "Retail store with responsive lighting" },
  { id: "c5", title: "Advanced Homes", sub: "Effortless comfort without apps or screens.", img: "/carouselimages/advancehome.png", alt: "Modern smart home with ambient intelligence" }
];

export default function ComplexCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);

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
      const gapPx = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '24') || 24;

      const vw = el.clientWidth;
      // how many full cards can fit? clamp 1..3
      const count = Math.max(1, Math.min(3, Math.floor((vw + gapPx) / (cardWidth + gapPx))));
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

  // Progress (no overrun)
  const lastVisible = Math.min(currentIndex + visibleCount, cards.length);
  const progress = Math.min(1, lastVisible / cards.length);
  const progressPercentage = Math.round(progress * 100);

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
    
    // Calculate next index and update state in one go
    const nextIndex = Math.min(currentIndex + visibleCount, maxIndex);
    setCurrentIndex(nextIndex);
    
    // Use requestAnimationFrame to ensure state is updated before animation starts
    requestAnimationFrame(() => {
      animateToIndex(nextIndex);
    });
  }, [isAnimating, atEnd, currentIndex, visibleCount, maxIndex, animateToIndex]);

  const goToPrev = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (isAnimating || atStart) return;
    
    // Calculate previous index and update state in one go
    const prevIndex = Math.max(currentIndex - visibleCount, 0);
    setCurrentIndex(prevIndex);
    
    // Use requestAnimationFrame to ensure state is updated before animation starts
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
      <div className="w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-8  px-6 sm:px-12 lg:px-24 xl:px-32">
          <h2
            className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.5rem] lg:text-[4rem] font-bold leading-tight max-w-4xl"
            style={{ fontFamily: 'var(--font-amenti, Poppins, system-ui, sans-serif)' }}
          >
            Where It Changes Everything
         </h2>

          <div className="flex gap-2 self-end">
            <button
              onClick={goToPrev}
              disabled={atStart}
              aria-label="Previous slide"
              className={`p-2 rounded-full transition-all duration-200 transform active:scale-95 ${
                atStart
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-emerald-600 hover:bg-emerald-50 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:ring-opacity-50'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={goToNext}
              disabled={atEnd}
              aria-label="Next slide"
              className={`p-2 rounded-full transition-all duration-200 transform active:scale-95 ${
                atEnd
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-emerald-600 hover:bg-emerald-50 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:ring-opacity-50'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div ref={viewportRef} className="relative w-full overflow-x-visible">
          <div
            ref={trackRef}
            className="flex gap-6 will-change-transform w-max pl-6 sm:pl-12 lg:pl-24 xl:pl-32"
            // IMPORTANT: no inline transform here; GSAP controls x
          >
            {cards.map((card) => (
              <div key={card.id} className="flex-shrink-0">
                <div className="relative overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 w-[280px] h-[350px] md:w-[360px] md:h-[450px] lg:w-[400px] rounded-lg lg:h-[450px]">
                  <div className="absolute inset-0 bg-gray-200">
                    <Image
                      src={card.img}
                      alt={card.alt}
                      fill
                      className="object-cover w-full h-full"
                      sizes="(max-width: 768px) 280px, (max-width: 1024px) 360px, 400px"
                      priority={card.id === "c1"}
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 px-6 pb-4 pt-10 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="inline-block bg-black/60 text-white px-3 py-1.5 mb-2 rounded">
                      <h3 className="text-xl font-bold">{card.title}</h3>
                    </div>
                    <p className="text-white/90 text-sm">{card.sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        {/* Progress Bar */}
        <div className="mt-10 max-w-5xl mx-auto">
          <div
            className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPercentage}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 transition-[width] duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* A11y live region */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {`Slide ${Math.min(currentIndex + 1, cards.length)} of ${cards.length}`}
        </div>
      </div>
      </div>
    </section>
  );
}
