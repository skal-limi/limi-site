"use client";

import React, { useRef, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";

// Polyfill for requestIdleCallback
const requestIdleCallback =
  typeof window !== "undefined"
    ? window.requestIdleCallback ||
      ((cb) =>
        setTimeout(
          () =>
            cb({
              didTimeout: false,
              timeRemaining: () => 0,
            }),
          1
        ))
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

import MobileAppSection from "./components/mobile-app/MobileAppSection";
import IntegrationShowcaseSection from "./components/integration/IntegrationShowcaseSection";
import FinalHeroSection from "./components/hero/FinalHeroSection";
import ImageShowcase from "./components/version2/ImageShowcase";
import ModulesShowcase from "./components/version2/ModulesShowcase";
import PlugPlayInteract from "./components/version2/PlugPlayInteract";
import ModularSurfaces from "./components/version2/ModularSurfaces";
import Locations from "./components/version2/Locations";
import Footer from "./components/version2/Footer";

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

export default function LimiVersionFinalPage() {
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

    const idleId = requestIdleCallback(
      () => {
        lenisRef.current = new Lenis({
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
      },
      { timeout: 2000 }
    );

    return () => {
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

  useEffect(() => {
    if (typeof window === "undefined") return;

    let videoElements = [];

    const idleId = requestIdleCallback(() => {
      const imageUrls = [
        "/version2/section_2.png",
        "/version2/section_3.png",
        "/light-images/light-ceiling.png",
        "/light-images/light-floor.png",
        "/light-images/light-wall.png",
        "/light-images/light-table.jpg",
        "/version2/section_9.png",
        "/carouselimages/hospitality.png",
        "/carouselimages/seniorcare.png",
        "/carouselimages/realestate.png",
        "/carouselimages/retail.png",
        "/carouselimages/advancehome.png",
        "/logo/logo.svg",
        "/logo/logo-white.svg",
        "/logo/logo-full-black.svg",
      ];

      imageUrls.forEach((src) => {
        try {
          const img = new window.Image();
          img.src = src;
        } catch (error) {
          console.error("Image preload error:", src, error);
        }
      });

      const videoUrls = [
        "/limiai/01_Compressed.m4v",
        "/limiai/step1.mp4",
        "/limiai/02_Compressed.m4v",
        "/limiai/step2.mp4",
        "/limiai/03_step.mp4",
        "/limiai/LIMI_AI_Dashboard.mp4",
      ];

      videoElements = videoUrls.map((src) => {
        try {
          const video = document.createElement("video");
          video.src = src;
          video.preload = "auto";
          video.muted = true;
          video.playsInline = true;
          video.load();
          return video;
        } catch (error) {
          console.error("Video preload error:", src, error);
          return null;
        }
      });
    }, { timeout: 3000 });

    return () => {
      if (idleId) {
        cancelIdleCallback(idleId);
      }

      videoElements.forEach((video) => {
        if (!video) return;
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch (error) {
          console.error("Video preload cleanup error:", error);
        }
      });
    };
  }, []);

  return (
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
    </div>
  );
}
