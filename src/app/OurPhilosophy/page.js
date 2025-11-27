import { Suspense } from "react";
import AboutUsToggle from "./AboutUsToggle";

export default function OurphilosophyPage() {
  return (
    <div className="bg-white min-h-screen">
      <Suspense fallback={null}>
        <AboutUsToggle />
      </Suspense>
    </div>
  );
}