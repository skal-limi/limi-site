"use client";

import { useEffect, useRef, useState, useMemo, Suspense } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";

gsap.registerPlugin(ScrollTrigger);

// Dynamically import R3F to avoid SSR issues
const ThreeCanvas = dynamic(
  () =>
    import("@react-three/fiber").then((mod) => {
      const { Canvas } = mod;
      return function CanvasWrapper(props) {
        return <Canvas {...props} />;
      };
    }),
  { ssr: false }
);

// Separate 3D model component
function Model({ scrollProgress }) {
  const { useGLTF } = require("@react-three/drei");
  const { useThree, useFrame } = require("@react-three/fiber");

  const { scene } = useGLTF("/models/chandler.glb");
  const modelRef = useRef();
  const { gl } = useThree();
  const animationsRef = useRef({});

  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    clone.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        child.material.transparent = true;
        child.material.opacity = 0;
        child.material.needsUpdate = true;
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    gl.setClearColor(0x000000, 0);
    modelRef.current = clonedScene;
  }, [gl, clonedScene]);

  const modelParts = useMemo(() => {
    const parts = {
      main_base_with_wires: null,
      bases: null,
      small_wires: null,
      pendants: null,
      wire_holders: null,
      light_holders: null,
    };
    const originalPositions = {};
    const animationOffsets = {
      main_base_with_wires: { y: -2 },
      bases: { y: -1.8 },
      wire_holders: { y: -1.6 },
      small_wires: { y: -1.4 },
      light_holders: { y: -1.2 },
      pendants: { y: -1 },
    };

    clonedScene.traverse((child) => {
      if (child.isMesh) {
        const nameMap = {
          main_base_with_wires: "main_base_with_wires",
          "3_bases": "bases",
          small_wires: "small_wires",
          Pendants: "pendants",
          wire_holders: "wire_holders",
          light_holders: "light_holders",
        };
        const key = nameMap[child.name];
        if (key) {
          parts[key] = child;
          originalPositions[key] = child.position.clone();
          child.position.y += animationOffsets[key].y;
        }
      }
    });

    animationsRef.current = { originalPositions, animationOffsets };
    return parts;
  }, [clonedScene]);

  // Create GSAP timelines
  useEffect(() => {
    if (!modelRef.current) return;
    const { originalPositions } = animationsRef.current;
    const animations = {};

    Object.keys(modelParts).forEach((partName) => {
      const part = modelParts[partName];
      const origPos = originalPositions[partName];
      if (part && origPos) {
        animations[partName] = gsap
          .timeline({ paused: true })
          .to(part.position, { y: origPos.y, duration: 1, ease: "power2.out" }, 0)
          .to(part.material, { opacity: 1, duration: 1, ease: "power2.out" }, 0);
      }
    });

    animationsRef.current.animations = animations;
  }, [modelParts]);

  // Update based on scroll
  useEffect(() => {
    const { animations } = animationsRef.current;
    if (!animations) return;

    // Spread animations across 20%-80% scroll range
    const ranges = {
      main_base_with_wires: [0.15, 0.3],
      bases: [0.25, 0.4],
      wire_holders: [0.35, 0.5],
      small_wires: [0.45, 0.6],
      light_holders: [0.55, 0.7],
      pendants: [0.65, 0.8],
    };

    Object.keys(ranges).forEach((partName) => {
      if (animations[partName]) {
        const [start, end] = ranges[partName];
        const progress =
          scrollProgress < start
            ? 0
            : Math.min((scrollProgress - start) / (end - start), 1);
        animations[partName].progress(progress);
      }
    });
  }, [scrollProgress]);

  // Subtle rotation
  useFrame(({ clock }) => {
    if (modelRef.current) {
      modelRef.current.rotation.y =
        Math.sin(clock.getElapsedTime() * 0.15) * 0.04;
    }
  });

  return modelRef.current ? (
    <primitive object={modelRef.current} scale={0.02} position={[5, -1, 0.6]} />
  ) : null;
}

function PendantScene({ scrollProgress }) {
  const { Environment } = require("@react-three/drei");

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <Suspense fallback={null}>
        <Model scrollProgress={scrollProgress} />
        <Environment preset="apartment" />
      </Suspense>
    </>
  );
}

export default function ProductExplodedView() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Labels that fade in at different scroll points
  const labels = [
    { text: "Base", sub: "Universal mounting system", threshold: 0.25 },
    { text: "Light", sub: "AI-driven illumination", threshold: 0.5 },
    { text: "Sense", sub: "Ambient intelligence", threshold: 0.7 },
  ];

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: `+=${window.innerHeight * 2}px`,
      scrub: 1,
      pin: true,
      pinSpacing: true,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => trigger.kill();
  }, [isMobile]);

  // Mobile fallback — static image
  if (isMobile) {
    return (
      <section className="relative bg-[#0A0A0A] py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2
            className="font-amenti font-medium text-white mb-6"
            style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)" }}
          >
            Three Modules. One System.
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto mb-12">
            Base, Light, and Sense — snap together in any combination, on any
            surface.
          </p>
          <div className="relative w-full max-w-md mx-auto aspect-square">
            <img
              src="/limiFinal/base_new.png"
              alt="LIMI modular system"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative h-screen bg-[#0A0A0A] overflow-hidden"
    >
      {/* 3D Canvas */}
      <div
        ref={canvasRef}
        className="absolute inset-0 z-10"
        style={{ opacity: Math.min(scrollProgress * 4, 1) }}
      >
        <ThreeCanvas
          camera={{ position: [0, 0, 10], fov: 50 }}
          style={{ background: "transparent" }}
          dpr={[1, 2]}
          performance={{ min: 0.5 }}
        >
          <PendantScene scrollProgress={scrollProgress} />
        </ThreeCanvas>
      </div>

      {/* Floating Labels */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="max-w-6xl mx-auto px-6 h-full flex flex-col justify-center">
          {labels.map((label, i) => {
            const opacity =
              scrollProgress < label.threshold
                ? 0
                : Math.min((scrollProgress - label.threshold) / 0.1, 1);
            return (
              <div
                key={i}
                className="mb-16 transition-all duration-300"
                style={{
                  opacity,
                  transform: `translateY(${(1 - opacity) * 20}px)`,
                }}
              >
                <h3 className="font-amenti text-3xl md:text-4xl font-medium text-white">
                  {label.text}
                </h3>
                <p className="text-[#A0A0A0] text-sm mt-1">{label.sub}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section heading at the top */}
      <div
        className="absolute top-12 left-0 right-0 z-20 text-center"
        style={{
          opacity: scrollProgress < 0.1 ? scrollProgress * 10 : 1 - Math.max(0, (scrollProgress - 0.3) * 3),
        }}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5]">
          The System
        </p>
      </div>
    </section>
  );
}
