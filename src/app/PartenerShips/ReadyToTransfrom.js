"use client";

import { motion } from 'framer-motion';
import Image from "next/image";
import { useState } from 'react';
import bgLeft from "@/assets/images/Vector-left.png";
import bgRight from "@/assets/images/Vector-right.png";
import bgCenter from "@/assets/images/Vector-center.png";
import dynamic from 'next/dynamic';

// Dynamically import the modal to avoid SSR issues
const GetInTouchModal = dynamic(
  () => import('../limi_version_final/components/FutureSection').then((mod) => mod.GetInTouchModal),
  { ssr: false }
);

export default function Readytotransfrom() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };
  return (
    <motion.section 
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full bg-black py-24 px-4 flex justify-center"
    >
      <div
        className="
          relative 
          w-full max-w-5xl 
          rounded-2xl 
          bg-[#a3ddab] 
          overflow-hidden 
          px-6 py-14 
          text-center 
          shadow-[0_20px_50px_rgba(134,209,155,0.25)]
        "
      >
        {/* LEFT vector */}
        <div className="absolute left-0 top-0 h-full w-full overflow-hidden">
          <Image
            src={bgLeft}
            alt="vector-left"
            className="h-full w-auto opacity-40 pointer-events-none mix-blend-soft-light"
          />
        </div>

        {/* RIGHT vector */}
        <div className="absolute right-0 top-0 h-full w-full overflow-hidden">
          <Image
            src={bgRight}
            alt="vector-right"
            className="h-full w-auto opacity-40 pointer-events-none mix-blend-soft-light"
          />
        </div>

        {/* CENTER vector */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            src={bgCenter}
            alt="vector-center"
            className="h-full w-auto opacity-40 pointer-events-none mix-blend-soft-light"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-black">
              Ready to Transform Your Space?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-sm sm:text-base text-black/70 max-w-xl mx-auto">
              Discover our range of innovative lighting solutions and experience
              the perfect balance of technology and design.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <button
              onClick={openModal}
              className="
                mt-4 px-8 py-3 
                bg-black text-white 
                rounded-full text-sm 
                hover:opacity-80 
                hover:scale-105
                transition-all duration-300
                font-medium
                shadow-lg
              "
            >
              Contact us
            </button>
          </motion.div>
        </div>
      </div>
      <GetInTouchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </motion.section>
  );
}
