"use client";

import { Suspense, lazy } from "react";
import OurValues from "./OurValues";

// Lazy imports (same as your original)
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

// 🔥 IMPORTANT: Ensure no component can overflow
const SectionWrapper = ({ children, label }) => (
  <section
    aria-label={label}
    className="
      w-full 
      overflow-x-hidden 
      max-w-[100vw] 
      relative 
      prevent-scroll
    "
  >
    {children}
  </section>
);

const AboutUsPage = () => {
  return (
    <main className="w-full overflow-x-hidden max-w-[100vw] flex flex-col relative prevent-scroll">

      {/* Banner */}
      <Suspense fallback={<div className="h-[60vh] bg-black/10 animate-pulse" />}>
        <SectionWrapper label="Banner">
          <Banner />
        </SectionWrapper>
      </Suspense>

      {/* Values */}
      <Suspense fallback={<div className="h-[50vh] bg-black/10 animate-pulse" />}>
        <SectionWrapper label="Company Values">
          <ValuesSection />
        </SectionWrapper>
      </Suspense>

      {/* Mission */}
      <Suspense fallback={<div className="h-[50vh] bg-black/10 animate-pulse" />}>
        <SectionWrapper label="Mission">
          <MissionSection />
        </SectionWrapper>
      </Suspense>

      {/* Limi Cards */}
      <Suspense fallback={<div className="h-[60vh] bg-black/10 animate-pulse" />}>
        <SectionWrapper label="LIMI Cards">
          <LIMICards />
        </SectionWrapper>
      </Suspense>

      {/* Team Section */}
      <Suspense fallback={<div className="h-[60vh] bg-black/10 animate-pulse" />}>
        <SectionWrapper label="Meet Our Team">
          <MeetOurTeam />
        </SectionWrapper>
      </Suspense>

      {/* Our Values */}
      <Suspense fallback={<div className="h-[60vh] bg-black/10 animate-pulse" />}>
        <SectionWrapper label="Our Values">
          <OurValues />
        </SectionWrapper>
      </Suspense>

      {/* Ready To Transform CTA */}
      <Suspense fallback={<div className="h-[50vh] bg-black/10 animate-pulse" />}>
        <SectionWrapper label="Ready to Transform">
          <Readytotransfrom />
        </SectionWrapper>
      </Suspense>

    </main>
  );
};

export default AboutUsPage;
