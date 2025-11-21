'use client';

import React, { Suspense, lazy } from "react";
import Banner from "./Banner"; // keep above-the-fold SSR

// Lazy-loaded components
const ProductsSection = lazy(() => import("./ProductsSection"));
const HowItWorks = lazy(() => import("./HowitWorks"));
const WhyChooseUs = lazy(() => import("./WhyChooseUs"));
const LimiAIHero = lazy(() => import("./LimiAiHero"));
const Readytotransfrom = lazy(() =>
  import("../PartenerShips/ReadyToTransfrom")
);

// Skeleton Loader
function SectionSkeleton() {
  return (
    <div className="animate-pulse py-20 px-6 w-full max-w-5xl mx-auto">
      <div className="h-5 w-40 bg-gray-200 rounded mb-4"></div>
      <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
      <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
      <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      {/* Above-the-fold: no lazy, no suspense */}
      <Banner />

      {/* Below-the-fold lazy loading */}
      <Suspense fallback={<SectionSkeleton />}>
        <ProductsSection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <HowItWorks />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <WhyChooseUs />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <LimiAIHero />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <Readytotransfrom />
      </Suspense>
    </>
  );
}
