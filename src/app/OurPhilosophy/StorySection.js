"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import Image from "next/image";
import img12 from "@/assets/images/img12.png"; // Replace with correct image if needed

export default function StorySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const controls = useAnimation();
  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView]);

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      className="w-full bg-white px-6 md:px-16 py-20 flex justify-center"
    >
      <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* LEFT SIDE IMAGE */}
        <motion.div
          className="relative w-full h-[420px] md:h-[480px] rounded-md overflow-hidden"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          viewport={{ once: true }}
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

        {/* RIGHT SIDE TEXT */}
        <motion.div
          initial="hidden"
          animate={controls}
          className="flex flex-col justify-center space-y-6"
        >
          {/* Title */}
          <motion.div variants={item}>
            <h2 className="text-[28px] md:text-[32px] font-amenti-medium text-black">
              Our Story
            </h2>
          </motion.div>

          {/* Top section text */}
          <motion.div className="space-y-4" variants={item}>
            <p className="text-[18px] leading-relaxed font-poppins-medium text-black">
              We’re Not a Light Company <br />
              We’re a Platform of AI.
            </p>

            <p className="text-[15px] leading-relaxed text-black/70 font-poppins-regular">
              We began with light because every space already has one — and that’s
              the perfect foundation for intelligence. But what we’re building goes
              far beyond illumination.
            </p>
          </motion.div>

          {/* Bottom section text */}
          <motion.div variants={item} className="space-y-4">
            <p className="text-[15px] leading-relaxed text-black/70 font-poppins-regular">
              LIMI AI is a platform that lets you install, upgrade, and orchestrate
              any form of ambient intelligence — from voice and motion to full
              spatial awareness — using the same modular infrastructure.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
