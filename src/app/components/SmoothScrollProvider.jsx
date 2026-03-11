"use client";

import { useEffect, useRef, useCallback } from "react";
import "lenis/dist/lenis.css";

export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

    if (isIOS) {
      document.documentElement.style.scrollBehavior = "auto";
    }

    let cancelled = false;

    import("lenis")
      .then((mod) => {
        if (cancelled) return;

        const LenisClass = mod.default || mod;

        lenisRef.current = new LenisClass({
          duration: 1.2,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          direction: "vertical",
          gestureDirection: "vertical",
          smooth: true,
          mouseMultiplier: 1,
          smoothTouch: false,
          touchMultiplier: 2,
          infinite: false,
          autoResize: true,
        });

        function raf(time) {
          if (lenisRef.current) {
            lenisRef.current.raf(time);
          }
          rafIdRef.current = requestAnimationFrame(raf);
        }

        rafIdRef.current = requestAnimationFrame(raf);
      })
      .catch((err) => {
        console.error("Lenis init error:", err);
      });

    return () => {
      cancelled = true;
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  return <>{children}</>;
}
