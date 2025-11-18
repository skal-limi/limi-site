"use client";

import React, { useRef, useEffect, useCallback, Suspense } from "react";
import dynamic from "next/dynamic";
import { useReportWebVitals } from 'next/web-vitals';
import Head from 'next/head';

import "lenis/dist/lenis.css";

// Lazy load non-critical components
const MobileAppSection = dynamic(() => import("./components/mobile-app/MobileAppSection"), {
  loading: () => <div className="min-h-screen" />,
  ssr: false
});

const IntegrationShowcaseSection = dynamic(() => import("./components/integration/IntegrationShowcaseSection"), {
  loading: () => <div className="min-h-screen" />
});

const FinalHeroSection = dynamic(() => import("./components/hero/FinalHeroSection"), {
  loading: () => <div className="h-screen" />
});

const ImageShowcase = dynamic(() => import("./components/version2/ImageShowcase"));
const ModulesShowcase = dynamic(() => import("./components/version2/ModulesShowcase"));
const PlugPlayInteract = dynamic(() => import("./components/version2/PlugPlayInteract"));
const ModularSurfaces = dynamic(() => import("./components/version2/ModularSurfaces"));
const Locations = dynamic(() => import("./components/version2/Locations"));
const Footer = dynamic(() => import("./components/version2/Footer"));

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

// Web Vitals Reporting
export function reportWebVitals(metric) {
  if (process.env.NODE_ENV === 'development') {
    console.log(metric);
  }
  // You can also send metrics to an analytics service here
}

// Dynamic import for ComplexCarousel with better error handling and loading state
const ComplexCarousel = dynamic(
  () =>
    import("@/app/components/ComplexCarousel")
      .then((mod) => mod?.default || (() => null))
      .catch(() => () => null),
  {
    ssr: false,
    loading: () => (
      <div className="h-screen bg-white flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    ),
  }
);

function LimiVersionFinalPage() {
  const pageRef = useRef(null);
  const lenisRef = useRef(null);
  const rafIdRef = useRef(null);
  const frameCountRef = useRef(0);

  // Initialize Lenis with iOS compatibili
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

                    if (frameCountRef.current % 2 === 0) {
                      const progress =
                        lenis.limit > 0 ? currentScrollY / lenis.limit : 0;
                      window.dispatchEvent(
                        new CustomEvent("limi-final-scroll", {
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
      window.dispatchEvent(new CustomEvent("limi-final-resize"));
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
        className="limi-final-page loaded"
        style={{
          transform: "translateZ(0)",
          willChange: "transform",
          backfaceVisibility: "hidden",
          perspective: "1000px",
        }}
      >
        <Suspense fallback={<div className="min-h-screen" />}>
          <main className="transition-opacity duration-300 opacity-100">
            <FinalHeroSection />
            <ImageShowcase />
            <div id="modules-showcase">
              <ModulesShowcase />
            </div>
            <ModularSurfaces />
            <div id="plug-play-section">
              <PlugPlayInteract />
            </div>
            <MobileAppSection />
            <IntegrationShowcaseSection />
            <div id="complex-carousel">
              <ComplexCarousel />
            </div>
            <Locations />
            <Footer />
          </main>
        </Suspense>
      </div>
    </>
  );
}

export default React.memo(LimiVersionFinalPage);
