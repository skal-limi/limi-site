"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import BigImage from "@/assets/images/productBanner.png";

export default function Banner() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.25, 0.1, 0.25, 1],
        delay: 0.6
      }
    }
  };

  return (
    <section className="w-full bg-[#0E0E0E] pt-28 pb-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* ---------- TEXT (LEFT ALIGNED WITH IMAGE) ---------- */}
        <motion.div 
          className="text-left text-white space-y-4 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight"
            variants={itemVariants}
          >
            Lorem ipsum dolor sit amet
          </motion.h2>

          <motion.p 
            className="text-sm md:text-base lg:text-lg text-white/70 max-w-3xl leading-relaxed"
            variants={itemVariants}
          >
            Lorem ipsum dolor sit amet consectetur. Rhoncus nisl facilisis mauris 
            orci magna enim varius pellentesque vulputate. Cras purus luctus pharetra 
            tempus sed at. Velit diam vitae tellus tincidunt. Ultrices arcu pretium 
            enim pretium egestas in vitae. Id.
          </motion.p>
        </motion.div>

        {/* ---------- IMAGE (aligned with text) ---------- */}
        <motion.div 
          className="rounded-xl overflow-hidden shadow-xl max-w-[1200px]"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <Image
            src={BigImage}
            alt="showcase"
            className="w-full h-auto object-cover"
            priority
          />
        </motion.div>

      </div>
    </section>
  );
}
