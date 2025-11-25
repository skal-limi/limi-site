"use client";

import React, { useRef, useEffect, useCallback, Suspense } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Head from 'next/head';

import "lenis/dist/lenis.css";

// Dynamic imports with custom loading placeholders
const ContactSection = dynamic(() => import("./Banner"), {
  loading: () => <div className="w-full h-screen flex items-center justify-center text-white/70 text-lg animate-pulse">Loading…</div>,
  ssr: false
});
const FAQSection = dynamic(() => import("./FAQsection"), {
  loading: () => <div className="w-full h-screen flex items-center justify-center text-white/70 text-lg animate-pulse">Loading…</div>,
  ssr: false
});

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

function ContactUsPage() {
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
                        new CustomEvent("contact-us-scroll", {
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
      window.dispatchEvent(new CustomEvent("contact-us-resize"));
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
        className="contact-us-page loaded w-full bg-black text-white"
        style={{
          transform: "translateZ(0)",
          willChange: "transform",
          backfaceVisibility: "hidden",
          perspective: "1000px",
        }}
      >
        <Suspense fallback={<div className="min-h-screen" />}>
          {/* GLOBAL PAGE FADE-IN */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* PAGE WRAPPER */}
            <Suspense
              fallback={
                <div className="w-full h-screen flex items-center justify-center text-white/70 text-lg">
                  Loading…
                </div>
              }
            >
              <ContactSection />
              <FAQSection />
            </Suspense>
          </motion.div>
        </Suspense>
      </div>
    </>
  );
}

export default React.memo(ContactUsPage);
