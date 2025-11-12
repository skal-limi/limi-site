"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { gsap } from "./lib/gsapConfig";

// Polyfill for requestIdleCallback
const requestIdleCallback =
  typeof window !== "undefined"
    ? window.requestIdleCallback ||
      ((cb) =>
        setTimeout(() => cb({ didTimeout: false, timeRemaining: () => 0 }), 1))
    : () => {};

const cancelIdleCallback =
  typeof window !== "undefined"
    ? window.cancelIdleCallback || clearTimeout
    : () => {};

// Check if iOS
const isIOS =
  typeof window !== "undefined" &&
  /iPad|iPhone|iPod/.test(navigator.userAgent) &&
  !window.MSStream;
import Header from "./components/header/Header";
import MainHeroSection from "./components/hero/MainHeroSection";
import TransformHeroSection from "./components/hero/TransformHeroSection";
import VideoHeroSection from "./components/hero/VideoHeroSection";
import KhalahHeroSection from "./components/hero/KhalahHeroSection";
import NewHeroSection from "./components/hero/NewHeroSection";
import HeroInfoSection from "./components/hero-info/HeroInfoSection";
import ReimagineSection from "./components/reimagined/ReimagineSection";
import MobileAppSection from "./components/mobile-app/MobileAppSection";
import PrinciplesSection from "./components/principles/PrinciplesSection";
import IntegrationShowcaseSection from "./components/integration/IntegrationShowcaseSection";
import StickyImagesSection from "./components/sticky-images/StickyImagesSection";
import Bento from "./components/bento/Bento";
import ModularHeroSection from "./components/hero/ModularHeroSection";
import HowItWorks from "./components/HowItWorks";
import AssemblyScroll from "./components/AssemblyScroll";
import FutureSection from "./components/FutureSection";
import LightSection from "./components/LightSection";
import MapSection from "./components/MapSection";
import OfferingsSection from "./components/OfferingsSection";
import FinalHeroSection from "./components/hero/FinalHeroSection";
import ImageShowcase from "./components/version2/ImageShowcase";
import ModulesShowcase from "./components/version2/ModulesShowcase";
import PlugPlayInteract from "./components/version2/PlugPlayInteract";
import ModularSurfaces from "./components/version2/ModularSurfaces";
import Locations from "./components/version2/Locations";
import Footer from "./components/version2/Footer";

// Simplified dynamic imports with error handling
const TM01ShowcaseSection = dynamic(
  () =>
    import("./components/showcase/TM01ShowcaseSection")
      .then(
        (mod) =>
          mod?.default || (() => <div className="h-screen bg-gray-100" />)
      )
      .catch(() => () => <div className="h-screen bg-gray-100" />),
  {
    ssr: false,
    loading: () => <div className="h-screen bg-gray-100" />,
  }
);

const BentoFeaturesSection = dynamic(
  () =>
    import("./components/bento/BentoFeaturesSection")
      .then(
        (mod) =>
          mod?.default || (() => <div className="min-h-screen bg-gray-900" />)
      )
      .catch(() => () => <div className="min-h-screen bg-gray-900" />),
  {
    ssr: false,
    loading: () => <div className="min-h-screen bg-gray-900" />,
  }
);

const FeaturesCarousel = dynamic(
  () =>
    import("./components/features/FeaturesCarousel")
      .then(
        (mod) => mod?.default || (() => <div className="h-screen bg-white" />)
      )
      .catch(() => () => <div className="h-screen bg-white" />),
  {
    ssr: false,
    loading: () => <div className="h-screen bg-white" />,
  }
);

const ProcessHorizontalSlider = dynamic(
  () =>
    import("./components/process/ProcessHorizontalSlider")
      .then(
        (mod) => mod?.default || (() => <div className="h-screen bg-black" />)
      )
      .catch(() => () => <div className="h-screen bg-black" />),
  {
    ssr: false,
    loading: () => <div className="h-screen bg-black" />,
  }
);

const SupportedAppsSection = dynamic(
  () => import("./components/supported-apps/SupportedAppsSection"),
  { ssr: false }
);

const BentoNewSection = dynamic(
  () =>
    import("./components/BentoNewSection")
      .then(
        (mod) =>
          mod?.default || (() => <div className="min-h-screen bg-black" />)
      )
      .catch(() => () => <div className="min-h-screen bg-black" />),
  {
    ssr: false,
    loading: () => <div className="min-h-screen bg-black" />,
  }
);

import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Dynamic import for ComplexCarousel with error handling
const ComplexCarousel = dynamic(
  () =>
    import("@/app/components/ComplexCarousel")
      .then(
        (mod) => mod?.default || (() => <div className="h-screen bg-white" />)
      )
      .catch(() => () => <div className="h-screen bg-white" />),
  {
    ssr: false,
    loading: () => <div className="h-screen bg-white" />,
  }
);

// Conditional import to avoid prerender issues
// import PerformanceMonitor from

// Note: ISR configuration for App Router should be in layout.js or as route segment config
// export const revalidate = 3600; // Commented out to fix prerender error

export default function LimiVersionFinalPage() {
  const [headerVisible, setHeaderVisible] = useState(true);
  const pageRef = useRef(null);
  const footerContainerRef = useRef(null);
  const lastScrollY = useRef(0);
  const lenisRef = useRef(null);
  const rafIdRef = useRef(null);
  const frameCountRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const performanceMonitorRef = useRef(null);

  // Initialize Lenis with iOS compatibility
  useEffect(() => {
    // Skip on server-side
    if (typeof window === "undefined") return;

    // Apply iOS-specific fixes
    if (isIOS) {
      document.documentElement.style.scrollBehavior = "auto";
    }

    // Defer Lenis initialization until after first paint
    const idleId = requestIdleCallback(
      () => {
        // Ultra-responsive Lenis configuration for smooth, fast scrolling at 60+ FPS
        lenisRef.current = new Lenis({
          duration: 1.0, // Balanced duration for smooth but responsive feel
          easing: (t) => 1 - Math.pow(1 - t, 3), // Cubic ease-out for natural deceleration
          direction: "vertical",
          gestureDirection: "vertical",
          smooth: true,
          mouseMultiplier: 1.2, // Increased for more responsive mouse scrolling
          smoothTouch: false, // Disabled for performance
          touchMultiplier: 2, // Enhanced touch responsiveness
          wheelMultiplier: 1.2, // Increased for faster wheel scrolling
          infinite: false,
          autoResize: true,
          normalizeWheel: true,
          syncTouch: false, // Disable for better performance
        });

        // High-performance scroll handle with minimal operations
        let scrollTicking = false;
        const handleScroll = (lenis) => {
          if (!lenis || !lenis.scroll) return;

          if (!scrollTicking) {
            scrollTicking = true;

            // Use RAF for scroll updates
            requestAnimationFrame(() => {
              try {
                const currentScrollY = lenis.scroll || 0;
                const scrollDiff = Math.abs(
                  currentScrollY - (lastScrollY.current || 0)
                );

                // Responsive header visibility updates with iOS consideration
                if (scrollDiff > 5) {
                  setHeaderVisible(
                    currentScrollY <= 50 ||
                      currentScrollY < (lastScrollY.current || 0)
                  );
                  lastScrollY.current = currentScrollY;
                }

                // Always show header at top
                if (currentScrollY <= 50) {
                  setHeaderVisible(true);
                }
              } catch (error) {
                console.error("Scroll handler error:", error);
              }

              // More responsive custom event dispatch (every 2nd frame)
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

              scrollTicking = false;
            });
          }
        };

        // Add optimized scroll listener
        lenisRef.current.on("scroll", handleScroll);

        // Ultra-responsive animation loop for smooth 60+ FPS scrolling
        function ultraResponsiveRaf(currentTime) {
          frameCountRef.current++;

          // Update Lenis every frame for maximum responsiveness
          if (lenisRef.current) {
            lenisRef.current.raf(currentTime);
          }

          rafIdRef.current = requestAnimationFrame(ultraResponsiveRaf);
        }

        // Initialize performance monitor (development only) - commented out to fix prerender
        // if (process.env.NODE_ENV === 'development') {
        //   performanceMonitorRef.current = new PerformanceMonitor();
        //   performanceMonitorRef.current.start();
        //   performanceMonitorRef.current.showFPSCounter();
        // }

        // Start the ultra-responsive animation loop
        rafIdRef.current = requestAnimationFrame(ultraResponsiveRaf);
      },
      { timeout: 2000 }
    );

    return () => {
      // Clean up idle callback
      if (idleId) cancelIdleCallback(idleId);
      // Clean up animation frame
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }

      // Clean up performance monitor - commented out to fix prerender
      // if (performanceMonitorRef.current) {
      //   performanceMonitorRef.current.stop();
      //   performanceMonitorRef.current = null;
      // }

      // Clean up Lenis
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  // Optimized resize handler with iOS support
  const handleResize = useCallback(() => {
    if (typeof window === "undefined") return;

    // Use RAF for better performance
    if (window.resizeRAF) {
      cancelAnimationFrame(window.resizeRAF);
    }

    window.resizeRAF = requestAnimationFrame(() => {
      if (lenisRef.current) {
        lenisRef.current.resize();
      }
      // Throttled resize event dispatch
      window.dispatchEvent(new CustomEvent("limi-final-resize"));
    });
  }, []);

  useEffect(() => {
    window.addEventListener("resize", handleResize, { passive: true });

    // Reduced motion support
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      document.documentElement.classList.add("reduced-motion");
    }

    // Performance optimizations for 60+ FPS
    document.documentElement.style.scrollBehavior = "auto";

    // Enable hardware acceleration
    if (pageRef.current) {
      pageRef.current.style.transform = "translateZ(0)";
      pageRef.current.style.willChange = "transform";
    }

    return () => {
      window.removeEventListener("resize", handleResize);

      // Clean up RAF on resize
      if (window.resizeRAF) {
        cancelAnimationFrame(window.resizeRAF);
      }
    };
  }, [handleResize]);

  // Footer container padding animation (disabled on mobile)
  useEffect(() => {
    if (!footerContainerRef.current) return;

    // Check if device is mobile (viewport width < 1024px)
    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      // On mobile: Set static padding without animation
      gsap.set(footerContainerRef.current, {
        paddingLeft: "0.5rem",
        paddingRight: "0.5rem",
        paddingTop: "2rem",
      });
    } else {
      // On desktop: Apply padding animation
      // Set initial padding
      gsap.set(footerContainerRef.current, {
        paddingLeft: "8rem", // px-32 equivalent
        paddingRight: "8rem",
        paddingTop: "8rem", // pt-32 equivalent
      });

      // Create scroll trigger animation
      gsap.to(footerContainerRef.current, {
        paddingLeft: "1rem", // px-4 equivalent
        paddingRight: "1rem",
        paddingTop: "1rem", // pt-4 equivalent
        ease: "none",
        scrollTrigger: {
          trigger: footerContainerRef.current,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          toggleActions: "play none none reverse",
        },
      });
    }

    return () => {
      gsap.getById("footerPaddingAnimation")?.kill();
    };
  }, []);

  return (
    <>
      {/* Main Content */}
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
        {/* Header Navigation */}
        {/* <div
          className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-100 -translate-y-full"
          }`}
        >
          <Header />
        </div> */}

        <main className="transition-opacity duration-300 opacity-100">
          {/* Video Hero Section */}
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
          <ComplexCarousel />
          <Locations />
          <Footer />
          {/* <div id="about">
            <VideoHeroSection />
          </div> */}
          {/* Transform Section */}
          {/* <TransformHeroSection /> */}
          {/* Problem Section */}
          {/* <HeroInfoSection /> */}
          {/* <KhalahHeroSection /> */}
          {/* <div id="technology">
            <ModularHeroSection />
          </div> */}
          {/*  Section 5*/}

          {/* Integration Showcase Section - Seamlessly connect with your favorite tools */}
          {/* <div id="integration">
            <IntegrationShowcaseSection />
          </div> */}
          {/* Modular Intelligence Section */}
          {/* <AssemblyScroll /> */}
          {/* The Hub Section */}
          {/*Modularity Section */}
          {/* <ReimagineSection /> */}
          {/*  Section 4*/}
          {/* <PrinciplesSection /> */}
          {/* <LightSection />
          <MapSection />
          <div id="modules">
            <OfferingsSection />
          </div> */}
          {/* Section 10 */}
          {/* <div id="features">
            <BentoFeaturesSection />
          </div> */}
          {/* New Bento Section */}
          {/* <BentoNewSection /> */}
          {/*  Ecosystem Section */}
          {/* <TM01ShowcaseSection /> */}
          {/* Sticky Images Section - Wrapper for 3 scrolls */}
          {/* <div className="relative hidden md:block" style={{ height: "400vh" }}>
            <div className="sticky top-0 h-screen">
              <StickyImagesSection />
            </div>
          </div> */}
          {/* Section 8 */}
          {/* <FeaturesCarousel /> */}
          {/* Section 9 */}
          {/* <Bento/> */}
          {/* Section 9 */}
          {/* <NewHeroSection /> */}
          {/* Section 11 */}
          {/* <MainHeroSection /> */}
          {/* Complex Carousel Section */}
          {/* <div className="py-16 bg-white light-section-white">
            <ComplexCarousel />
          </div> */}
          {/* <div id="contact">
            <FutureSection />
          </div> */}
        </main>

        {/* Footer Container with Scroll  */}
        {/* <div ref={footerContainerRef} className="w-full pb-4 bg-[#F7F7F7]">
          <Footer />
        </div> */}
      </div>
    </>
  );
}
