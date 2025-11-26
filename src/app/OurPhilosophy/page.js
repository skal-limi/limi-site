import { Suspense } from "react";
import AboutUsToggle from "./AboutUsToggle";

export default function OurphilosophyPage() {
  return (
    //checking
    <div className="bg-white h-[800px] flex items-center justify-center">
      <Suspense fallback={null}>
        <AboutUsToggle />
      </Suspense>
    </div>
  );
}