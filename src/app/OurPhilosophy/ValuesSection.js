"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Floor from "../../assets/images/floor.png";

export default function OurPhilosophy({ onNavigate }) {
  return (
    <section className="relative w-full bg-white px-4 md:pl-14 md:pr-0 pt-20 pb-28 min-h-screen flex justify-center items-center overflow-hidden">
      <div className="w-full grid grid-cols-1 md:grid-cols-[40%_60%] gap-10 md:gap-16 items-stretch">

        {/* LEFT TEXT BLOCK */}
        <div className="space-y-10 pr-6">

          <div className="space-y-1">
            <h2 className="text-[28px] md:text-[34px] font-semibold text-black">Our Philosophy</h2>
            <p className="text-[15px] md:text-[18px] text-black/60">We value Freedom, Control & Privacy.</p>
          </div>

          <div>
            <p className="text-[15px]  md:text-[22px]  font-medium text-[#636466]">Interchangability</p>
            <p className="text-[15px]  md:text-[19px] leading-snug mb-4 text-[#636466]">
              Swap your hardware or AI in under 10 seconds
            </p>
            <p className="text-[14px] font-regular mb-4 leading-relaxed text-gray-400"> Do it by voice - Switch to the latest Vision module - or with a single click.</p>
            <div className="w-full h-[1px] bg-black/20"></div>
          </div>

          <div>
            <p className="text-[15px]  md:text-[22px]  font-medium text-[#636466]">Privacy</p>
            <p className="text-[15px]  md:text-[19px] leading-snug mb-4 text-[#636466]">
              Process Locally . Connect Internationally
            </p>
            <p className="text-[14px] font-regular mb-4 leading-relaxed text-gray-400">Your environment processes data within its own hub. Cloud connectivity is optional - enabled only when you choose to.</p>
      
            <div className="w-full h-[1px] bg-black/20"></div>
          </div>

          <div>
            <p className="text-[15px]  md:text-[22px]  font-medium text-[#636466]">Control</p>
            <p className="text-[15px]  md:text-[19px] leading-snug mb-4 text-[#636466]">
              Voice . Gesture . Touch
            </p>
            <p className="text-[14px] font-regular mb-4 leading-relaxed text-gray-400">However you prefer to interact, your space listens only when it should </p>
          </div>
        </div>

        {/* RIGHT IMAGE — drawer-from-right when page loads */}
        <motion.div
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-full h-full min-h-[320px] md:min-h-[420px] overflow-hidden"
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
