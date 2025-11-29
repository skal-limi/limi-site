"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Floor from "../../assets/images/floor.png";

export default function OurPhilosophy({ onNavigate }) {
  return (
    <section className="relative w-full bg-white px-6 md:px-14 pt-20 pb-28 flex justify-center overflow-hidden">
      <div className="max-w-[1350px] w-full grid grid-cols-1 md:grid-cols-[50%_50%] gap-12 md:gap-20">

        {/* LEFT TEXT BLOCK */}
        <div className="space-y-10 pr-6">

          <div className="space-y-1">
            <h2 className="text-[28px] md:text-[34px] font-semibold text-black">Our Philosophy</h2>
            <p className="text-[15px] md:text-[18px] text-black/60">We value Freedom, Control & Privacy.</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-[15px] md:text-[17px] font-medium text-black">Interchangability</h3>
            <p className="text-[13px] leading-relaxed text-black/70">
              <b>Swap your hardware or AI in under 10 seconds</b><br />Do it by voice - Switch to the latest Vision module - or with a single click.
            </p>
            <div className="w-full h-[1px] bg-black/20"></div>
          </div>

          <div className="space-y-2">
            <h3 className="text-[15px] md:text-[17px] font-medium text-black">Privacy</h3>
            <p className="text-[13px] leading-relaxed text-black/70">
              <b>Process Locally . Connect Internationally</b><br />Your environment processes data within its own hub. Cloud connectivity is optional.
            </p>
            <div className="w-full h-[1px] bg-black/20"></div>
          </div>

          <div className="space-y-2">
            <h3 className="text-[15px] md:text-[17px] font-medium text-black">Control</h3>
            <p className="text-[13px] leading-relaxed text-black/70">
              <b>Voice . Gesture . Touch</b><br />Your space listens only when it should.
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE — drawer-from-right when page loads */}
    <motion.div
  initial={{ x: "100%", opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}
  className="relative w-[95%] mx-auto h-[380px] md:h-[450px] md:w-[130%] md:mx-0 md:-ml-[15%] rounded-md overflow-hidden"
>
  <Image
    src={Floor}
    alt="Floor Lamp"
    fill
    style={{ objectFit: "cover", objectPosition: "center" }}
    priority
  />
</motion.div>
      </div>

      {/* Bottom Right Button */}
      <button
        onClick={() => onNavigate?.("limi")}
        className="absolute bottom-8 right-10 md:bottom-10 md:right-14 text-[16px] text-black underline underline-offset-[6px]"
      >
        Our Mission ›
      </button>
    </section>
  );
}
