"use client";

import { Suspense, lazy } from "react";

// Keep your imports exactly the same as requested
const Banner = lazy(() => import("./Banner").then(mod => ({ default: mod.Banner })));
const Analyticsinsights = lazy(() =>
  import("./AnalyticsInsights").then(mod => ({ default: mod.Analyticsinsights }))
);
const Limiroad = lazy(() =>
  import("./LimiRoad").then(mod => ({ default: mod.Limiroad }))
);
const Whylimi = lazy(() =>
  import("./WhyLimi").then(mod => ({ default: mod.Whylimi }))
);
const Readytotransfrom = lazy(() =>
  import("./ReadyToTransfrom").then(mod => ({ default: mod.default }))
);

const PartenerShips = () => {
  return (
    <main className="w-full overflow-x-hidden flex flex-col">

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
  );
};

export default PartenerShips;
