"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import Image from "next/image";
import img12 from "@/assets/images/img12.png";

export default function StorySection({ onNavigate }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3, once: true });

  const imgControls = useAnimation();
  const textControls = useAnimation();

  useEffect(() => {
    if (inView) {
      // Start image animation first
      imgControls.start("visible");
      // Start text animation after a small delay for smooth staggered effect
      setTimeout(() => {
        textControls.start("visible");
      }, 200);
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      className="
        w-full bg-white
        px-2 md:px-4
        pt-20 md:pt-32 pb-4
        flex justify-center overflow-x-hidden
      "
    >
      <div
        className="
          w-full max-w-[1200px]
          grid grid-cols-1 md:grid-cols-2
          gap-14 md:gap-20 lg:gap-28
          items-center
        "
      >
        {/* IMAGE – slides from LEFT */}
        <motion.div
          variants={{
            hidden: { opacity: 0, x: -70 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.9, ease: "easeOut" },
            },
          }}
          initial="hidden"
          animate={imgControls}
          className="
            relative w-full
            h-[350px] sm:h-[420px] md:h-[480px]
            rounded-xl overflow-hidden
          "
        >
          <Image
            src={img12}
            alt="Interior space showcase"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </motion.div>

        {/* TEXT – slides from RIGHT */}
        <motion.div
          variants={{
            hidden: { opacity: 0, x: 70 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.9, ease: "easeOut" },
            },
          }}
          initial="hidden"
          animate={textControls}
          className="flex flex-col gap-6 sm:gap-7"
        >
          <motion.h2 
            className="text-[28px] md:text-[32px] font-amenti-medium text-black cursor-pointer"
            whileHover={{ scale: 1.05, originX: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            Our Story
          </motion.h2>

          {/* Section 1 */}
          <motion.div 
            className="space-y-4"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <motion.p 
              className="text-[18px] leading-relaxed font-poppins-medium text-black"
              whileHover={{ color: "#374151" }}
              transition={{ duration: 0.2 }}
            >
              We’re Not a Light Company <br /> We’re a Platform of AI.
            </motion.p>
            <motion.p 
              className="text-[15px] leading-relaxed text-black/70 font-poppins-regular cursor-pointer hover:text-black/90 transition-colors duration-300"
              whileHover={{ x: 3 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              We began with light because every space already has one — and that’s
              the perfect foundation for intelligence. But what we’re building goes
              far beyond illumination.
            </motion.p>
          </motion.div>

          {/* Section 2 */}
          <motion.p 
            className="text-[15px] leading-relaxed text-black/70 font-poppins-regular cursor-pointer hover:text-black/90 transition-colors duration-300"
            whileHover={{ x: 3, scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            LIMI AI is a platform that lets you install, upgrade, and orchestrate
            any form of ambient intelligence — from voice and motion to full
            spatial awareness — using the same modular infrastructure.
          </motion.p>

          {/* Back button */}
          <div className="w-full flex justify-start pt-10">
            <button
              onClick={() => onNavigate("limi")}
              className="group relative px-4 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-full font-poppins-medium text-[14px] sm:text-[16px] flex items-center hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span className="mr-1 sm:mr-2 transition-transform duration-300 group-hover:-translate-x-1">‹</span> 
              <span className="hidden sm:inline">Back to Our Mission</span>
              <span className="sm:hidden">Back</span>
              <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
