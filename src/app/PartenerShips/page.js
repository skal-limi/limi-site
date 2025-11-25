"use client";

import React, { useRef, useEffect, useCallback, Suspense } from "react";
import dynamic from "next/dynamic";
import Head from 'next/head';

import "lenis/dist/lenis.css";

// Dynamic imports with custom loading placeholders
const Banner = dynamic(() => import("./Banner").then(mod => ({ default: mod.Banner })), {
  loading: () => <div className="h-[60vh] bg-black/20 animate-pulse" />,
  ssr: false
});
const Analyticsinsights = dynamic(() =>
  import("./AnalyticsInsights").then(mod => ({ default: mod.Analyticsinsights })),
  { loading: () => <div className="h-[50vh] bg-black/20 animate-pulse" />, ssr: false }
);
const Limiroad = dynamic(() =>
  import("./LimiRoad").then(mod => ({ default: mod.Limiroad })),
  { loading: () => <div className="h-[50vh] bg-black/20 animate-pulse" />, ssr: false }
);
const Whylimi = dynamic(() =>
  import("./WhyLimi").then(mod => ({ default: mod.Whylimi })),
  { loading: () => <div className="h-[50vh] bg-black/20 animate-pulse" />, ssr: false }
);
const Readytotransfrom = dynamic(() =>
  import("./ReadyToTransfrom").then(mod => ({ default: mod.default })),
  { loading: () => <div className="h-[50vh] bg-black/20 animate-pulse" />, ssr: false }
);

// Polyfill for requestIdleCallback with proper type checking
const requestIdleCallback = 
  (typeof window !== 'undefined' && window.requestIdleCallback) || 
  ((cb) => setTimeout(() => cb({ didTimeout: false, timeRemaining: () => 1 }), 1));

const cancelIdleCallback = 
  (typeof window !== 'undefined' && (window.cancelIdleCallback || clearTimeout)) || 
  ((id) => clearTimeout(id));

// Check if iOS
const isIOS = 
  typeof window !== 'undefined' && 
  /iPad|iPhone|iPod/.test(navigator.userAgent) && 
  !window.MSStream;

const PartenerShips = () => {
  const pageRef = useRef(null);
  const lenisRef = useRef(null);
  const rafIdRef = useRef(null);
  const frameCountRef = useRef(0);

  // Initialize Lenis with iOS compatibility and smooth scrolling
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isIOS) {
      document.documentElement.style.scrollBehavior = "auto";
    }

    let cancelled = false;

    const idleId = requestIdleCallback(
      () => {
        import("lenis")
          .then((mod) => {
            if (cancelled) return;

            const LenisClass = mod.default || mod;

            lenisRef.current = new LenisClass({
              duration: 1.0,
              easing: (t) => 1 - Math.pow(1 - t, 3),
              direction: "vertical",
              gestureDirection: "vertical",
              smooth: true,
              mouseMultiplier: 1.2,
              smoothTouch: false,
              touchMultiplier: 2,
              wheelMultiplier: 1.2,
              infinite: false,
              autoResize: true,
              normalizeWheel: true,
              syncTouch: false,
            });

            let scrollTicking = false;
            const handleScroll = (lenis) => {
              if (!lenis || typeof lenis.scroll === "undefined") return;

              if (!scrollTicking) {
                scrollTicking = true;

                requestAnimationFrame(() => {
                  try {
                    const currentScrollY = lenis.scroll || 0;

                    // Frame throttling: update every other frame
                    if (frameCountRef.current % 2 === 0) {
                      const progress =
                        lenis.limit > 0 ? currentScrollY / lenis.limit : 0;
                      window.dispatchEvent(
                        new CustomEvent("partnerships-scroll", {
                          detail: {
                            scroll: currentScrollY,
                            limit: lenis.limit,
                            velocity: lenis.velocity,
                            direction: lenis.direction,
                            progress,
                          },
                        })
                      );
                    }
                  } catch (error) {
                    console.error("Scroll handler error:", error);
                  }

                  scrollTicking = false;
                });
              }
            };

            lenisRef.current.on("scroll", handleScroll);

            function ultraResponsiveRaf(currentTime) {
              frameCountRef.current++;

              if (lenisRef.current) {
                lenisRef.current.raf(currentTime);
              }

              rafIdRef.current = requestAnimationFrame(ultraResponsiveRaf);
            }

            rafIdRef.current = requestAnimationFrame(ultraResponsiveRaf);
          })
          .catch((error) => {
            console.error("Lenis import error:", error);
          });
      },
      { timeout: 2000 }
    );

    return () => {
      cancelled = true;

      if (idleId) cancelIdleCallback(idleId);

      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }

      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const handleResize = useCallback(() => {
    if (typeof window === "undefined") return;

    if (window.resizeRAF) {
      cancelAnimationFrame(window.resizeRAF);
    }

    window.resizeRAF = requestAnimationFrame(() => {
      if (lenisRef.current) {
        lenisRef.current.resize();
      }
      window.dispatchEvent(new CustomEvent("partnerships-resize"));
    });
  }, []);

  useEffect(() => {
    window.addEventListener("resize", handleResize, { passive: true });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      document.documentElement.classList.add("reduced-motion");
    }

    document.documentElement.style.scrollBehavior = "auto";

    if (pageRef.current) {
      pageRef.current.style.transform = "translateZ(0)";
      pageRef.current.style.willChange = "transform";
    }

    return () => {
      window.removeEventListener("resize", handleResize);

      if (window.resizeRAF) {
        cancelAnimationFrame(window.resizeRAF);
      }
    };
  }, [handleResize]);

  return (
    <>
      <Head>
        {/* Preload critical resources */}
        <link 
          rel="preload" 
          href="/font/Amenti Medium.ttf" 
          as="font" 
          type="font/ttf" 
          crossOrigin="anonymous"
        />
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      
      <div
        ref={pageRef}
        className="partnerships-page loaded"
        style={{
          transform: "translateZ(0)",
          willChange: "transform",
          backfaceVisibility: "hidden",
          perspective: "1000px",
        }}
      >
        <Suspense fallback={<div className="min-h-screen" />}>
          <main className="w-full overflow-x-hidden flex flex-col transition-opacity duration-300 opacity-100">

      {/* Banner */}
      <Suspense fallback={<div className="h-[60vh] bg-black/20 animate-pulse" />}>
        <section aria-label="Partner Banner">
          <Banner />
        </section>
      </Suspense>

      {/* Analytics Insights */}
      <Suspense fallback={<div className="h-[50vh] bg-black/20 animate-pulse" />}>
        <section aria-label="Analytics Insights">
          <Analyticsinsights />
        </section>
      </Suspense>

      {/* Limi Road */}
      <Suspense fallback={<div className="h-[50vh] bg-black/20 animate-pulse" />}>
        <section aria-label="Limi Road">
          <Limiroad />
        </section>
      </Suspense>

      {/* Why Limi */}
      <Suspense fallback={<div className="h-[50vh] bg-black/20 animate-pulse" />}>
        <section aria-label="Why Limi">
          <Whylimi />
        </section>
      </Suspense>

      {/* Ready To Transform */}
      <Suspense fallback={<div className="h-[50vh] bg-black/20 animate-pulse" />}>
        <section aria-label="Ready to Transform">
          <Readytotransfrom />
        </section>
      </Suspense>

          </main>
        </Suspense>
      </div>
    </>
  );
};

export default React.memo(PartenerShips);
