"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";

// Critical — loads immediately
import FinalHeroSection from "./components/hero/FinalHeroSection";

// Lazy loaded sections
const ProductExplodedView = dynamic(
  () => import("@/app/components/ProductExplodedView"),
  {
    loading: () => <div className="h-screen bg-[#0A0A0A]" />,
    ssr: false,
  }
);

const ModuleCards = dynamic(() => import("@/app/components/ModuleCard"), {
  loading: () => <div className="min-h-[60vh] bg-black" />,
});

const PlugPlayInteract = dynamic(
  () => import("./components/version2/PlugPlayInteract"),
  {
    loading: () => <div className="min-h-[80vh] bg-black" />,
  }
);

const MobileAppSection = dynamic(
  () => import("./components/mobile-app/MobileAppSection"),
  {
    loading: () => <div className="min-h-[80vh] bg-[#0A0A0A]" />,
    ssr: false,
  }
);

const IndustryGrid = dynamic(() => import("@/app/components/IndustryGrid"), {
  loading: () => <div className="min-h-[80vh] bg-[#0A0A0A]" />,
});

const CTASection = dynamic(() => import("@/app/components/CTASection"), {
  loading: () => <div className="min-h-[40vh] bg-black" />,
});

const MinimalFooter = dynamic(
  () => import("@/app/components/MinimalFooter"),
  { loading: () => <div className="h-24 bg-black" /> }
);

export default function LimiVersionFinalPage() {
  return (
    <div className="bg-black">
      <Suspense fallback={<div className="h-screen bg-black" />}>
        {/* 1. Hero — full viewport video + "Infrastructure for Invisible AI" */}
        <FinalHeroSection />

        {/* 2. 3D Exploded View — scroll-pinned product reveal */}
        <ProductExplodedView />

        {/* 3. Three Modules — Base, Light, Sense cards */}
        <ModuleCards />

        {/* 4. How It Works — Plug, Play, Interact steps */}
        <PlugPlayInteract />

        {/* 5. Privacy & Local Processing — the differentiator */}
        <MobileAppSection />

        {/* 6. Industries — where LIMI lives */}
        <IndustryGrid />

        {/* 7. CTA + Footer */}
        <CTASection />
        <MinimalFooter />
      </Suspense>
    </div>
  );
}
