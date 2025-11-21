"use client";

import { Suspense, lazy } from "react";
import OurValues from "./OurValues";

// KEEPING ALL YOUR ORIGINAL IMPORT NAMES
const Banner = lazy(() =>
  import("./Banner").then(mod => ({ default: mod.Banner }))
);

const ValuesSection = lazy(() =>
  import("./ValuesSection").then(mod => ({ default: mod.default || mod.ValuesSection }))
);

const MissionSection = lazy(() =>
  import("./Mission").then(mod => ({ default: mod.default || mod.MissionSection }))
);

const LIMICards = lazy(() =>
  import("./LimiCards").then(mod => ({ default: mod.default || mod.LIMICards }))
);

const MeetOurTeam = lazy(() =>
  import("./MeetOurTeam").then(mod => ({ default: mod.default || mod.MeetOurTeam }))
);

const Readytotransfrom = lazy(() =>
  import("../PartenerShips/ReadyToTransfrom").then(mod => ({
    default: mod.default
  }))
);

const ContactUsPage = () => {
  return (
    <main className="w-full overflow-x-hidden flex flex-col">

      {/* Banner */}
      <Suspense fallback={<div className="h-[60vh] bg-black/10 animate-pulse" />}>
        <section aria-label="Banner">
          <Banner />
        </section>
      </Suspense>

      {/* Values */}
      <Suspense fallback={<div className="h-[50vh] bg-black/10 animate-pulse" />}>
        <section aria-label="Company Values">
          <ValuesSection />
        </section>
      </Suspense>

      {/* Mission */}
      <Suspense fallback={<div className="h-[50vh] bg-black/10 animate-pulse" />}>
        <section aria-label="Mission">
          <MissionSection />
        </section>
      </Suspense>

      {/* Limi Cards */}
      <Suspense fallback={<div className="h-[60vh] bg-black/10 animate-pulse" />}>
        <section aria-label="LIMI Cards">
          <LIMICards />
        </section>
      </Suspense>

      {/* Team Section */}
      <Suspense fallback={<div className="h-[60vh] bg-black/10 animate-pulse" />}>
        <section aria-label="Meet Our Team">
          <MeetOurTeam />
        </section>
      </Suspense>
      {/* Our Values */}
      <Suspense fallback={<div className="h-[60vh] bg-black/10 animate-pulse" />}>
        <section aria-label="Our Values">
          <OurValues />
        </section>
      </Suspense>

      {/* Ready To Transform CTA */}
      <Suspense fallback={<div className="h-[50vh] bg-black/10 animate-pulse" />}>
        <section aria-label="Ready to Transform">
          <Readytotransfrom />
        </section>
      </Suspense>

    </main>
  );
};

export default ContactUsPage;
