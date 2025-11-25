"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import Image from "next/image";
import img12 from "@/assets/images/img12.png";

export default function ValuesSection() {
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
      <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-14">

        {/* LEFT SIDE */}
        <motion.div
          className="space-y-10"
          initial="hidden"
          animate={controls}
        >
          {/* Title */}
          <motion.div variants={item}>
            <h2 className="text-[28px] md:text-[32px] font-amenti-medium text-black mb-2">
              Our Philosophy
            </h2>
            <p className="text-[18px] font-poppins-regular text-black/60">
              We value Freedom, Control & Privacy.
            </p>
          </motion.div>

          {/* Interchangeability */}
          <motion.div className="space-y-3" variants={item}>
            <h3 className="font-poppins-medium text-[16px] text-black">
              Interchangeability
            </h3>

            <p className="text-[13px] leading-relaxed text-black">
              <span className="font-poppins-medium">Swap your hardware or AI in under 10 seconds</span> <br />
              <span className="text-black/60">
                Do it by voice – Switch to the latest Vision module – or with a single click.
              </span>
            </p>

            <div className="w-full h-[1px] bg-black/15"></div>
          </motion.div>

          {/* Privacy */}
          <motion.div className="space-y-3" variants={item}>
            <h3 className="font-poppins-medium text-[16px] text-black">
              Privacy
            </h3>

            <p className="text-[13px] leading-relaxed text-black">
              <span className="font-poppins-medium">Process Locally . Connect Internationally</span><br />
              <span className="text-black/60">
                Your environment processes data within its own hub. Cloud connectivity is optional – enabled only when you choose to.
              </span>
            </p>

            <div className="w-full h-[1px] bg-black/15"></div>
          </motion.div>

          {/* Control */}
          <motion.div className="space-y-3" variants={item}>
            <h3 className="font-poppins-medium text-[16px] text-black">
              Control
            </h3>

            <p className="text-[13px] leading-relaxed text-black">
              <span className="font-poppins-medium">Voice . Gesture . Touch</span><br />
              <span className="text-black/60">
                However you prefer to interact, your space listens only when it should.
              </span>
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          className="relative w-full flex flex-col items-end"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          viewport={{ once: true }}
        >
          {/* Image Showcase */}
          <div
            className="w-full h-[500px] rounded-md relative overflow-hidden"
          >
            <Image
              src={img12}
              alt="Technology showcase"
              fill
              className="object-cover"
              sizes="(max-width: 998px) 150vw, 80vw"
              priority
            />
          </div>

          </motion.div>

      </div>
    </section>
  );
}
