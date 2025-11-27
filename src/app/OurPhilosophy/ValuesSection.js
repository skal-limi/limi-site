"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import Image from "next/image";
import img12 from "@/assets/images/img12.png";

export default function ValuesSection({ onNavigate }) {

  const ref = useRef(null);
  const inView = useInView(ref, { once: false });

  const left = useAnimation();
  const right = useAnimation();
  const bottom = useAnimation();

  useEffect(() => {
    if (inView) {
      left.start("show");
      right.start("show");
      bottom.start("show");
    } else {
      left.start("hidden");
      right.start("hidden");
      bottom.start("hidden");
    }
  }, [inView]);

  /** LEFT BLOCK — TEXT */
  const leftVariant = {
    hidden: { opacity: 0, x: -140 },
    show: {
      opacity: 1, x: 0,
      transition: { duration: 1, ease: "easeOut", staggerChildren: 0.15 }
    }
  };

  const leftChild = {
    hidden: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" }}
  };

  /** RIGHT BLOCK — IMAGE */
  const rightVariant = {
    hidden: { opacity: 0, x: 140 },
    show: {
      opacity: 1, x: 0,
      transition: { duration: 1.1, ease: "easeOut", delay: 0.2 }
    }
  };

  /** BOTTOM BLOCK — BUTTON */
  const bottomVariant = {
    hidden: { opacity: 0, y: 90 },
    show: {
      opacity: 1, y: 0,
      transition: { duration: 0.9, ease: "easeOut", delay: 0.5 }
    }
  };

  return (
    <section
      ref={ref}
      className="w-full bg-white py-20 md:py-32 px-4 flex justify-center"
    >

      <div className="max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">

        {/* LEFT — TEXT BLOCK */}
        <motion.div initial="hidden" animate={left} variants={leftVariant} className="space-y-8">
          
          <motion.div variants={leftChild}>
            <h2 className="text-[26px] md:text-[34px] font-amenti-medium text-black">
              Our Philosophy
            </h2>
            <p className="text-[16px] md:text-[18px] text-black/60 leading-relaxed">
              We value Freedom, Control & Privacy.
            </p>
          </motion.div>

          <motion.div variants={leftChild} className="space-y-2">
            <h3 className="text-[15px] md:text-[17px] font-poppins-medium text-black">Interchangeability</h3>
            <p className="text-[12px] sm:text-[14px] text-black/70 leading-relaxed">
              <b>Swap your hardware or AI in under 10 seconds</b><br />
              <span className="text-black/60">
                Do it by voice – Switch to the latest Vision module – or with a single click.
              </span>
            </p>
            <span className="block h-[1px] bg-black/15" />
          </motion.div>

          <motion.div variants={leftChild} className="space-y-2">
            <h3 className="text-[15px] md:text-[17px] font-poppins-medium text-black">Privacy</h3>
            <p className="text-[12px] sm:text-[14px] text-black/70 leading-relaxed">
              <b>Process Locally . Connect Internationally</b><br />
              <span className="text-black/60">
                Your environment processes data within its own hub. Cloud connectivity is optional – enabled only when you choose to.
              </span>
            </p>
            <span className="block h-[1px] bg-black/15" />
          </motion.div>

          <motion.div variants={leftChild} className="space-y-2">
            <h3 className="text-[15px] md:text-[17px] font-poppins-medium text-black">Control</h3>
            <p className="text-[12px] sm:text-[14px] text-black/70 leading-relaxed">
              <b>Voice . Gesture . Touch</b><br />
              <span className="text-black/60">
                However you prefer to interact, your space listens only when it should.
              </span>
            </p>
          </motion.div>

        </motion.div>

        {/* RIGHT — IMAGE BLOCK */}
        <motion.div initial="hidden" animate={right} variants={rightVariant} className="flex flex-col items-end">
          
          <div className="w-full h-[400px] relative overflow-hidden rounded-lg">
            <Image src={img12} alt="Showcase" fill className="object-cover" priority />
          </div>

          {/* Bottom Puzzle Piece */}
          <motion.button
            initial="hidden"
            animate={bottom}
            variants={bottomVariant}
            onClick={() => onNavigate("limi")}
            className="mt-6 px-7 py-3 bg-gradient-to-r from-[#90C29E] to-[#7FB089] text-white rounded-full 
                       font-poppins-medium text-[16px] shadow-lg hover:shadow-xl duration-300
                       hover:-translate-y-1"
          >
            Our Mission ›
          </motion.button>

        </motion.div>

      </div>

    </section>
  );
}
