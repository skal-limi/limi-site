'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const ModulesShowcase = () => {
  return (
    <section className="w-full min-h-[calc(100vh-80px)] flex items-center justify-center bg-white py-12 md:py-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-6 sm:gap-8 lg:flex-row lg:gap-8">
          {/* Image Section - Left Side - Slightly larger */}
          <motion.div
            className="w-full lg:w-[60%]"
            initial={{ y: -80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-gray-100">
              <Image
                src="/version2/section_3.webp"
                alt="Adaptive System Modules"
                fill
                loading="eager"
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
          
          {/* Content Section - Right Side - Slightly smaller */}
          <motion.div
            className="flex w-full flex-col justify-center lg:w-[40%]"
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          >
            <div className="max-w-md">
              <motion.p
                className="mb-10 mt-4 md:mt-8 text-2xl font-medium leading-tight tracking-tight text-black md:text-3xl lg:text-4xl"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.75, ease: 'easeOut', delay: 0.25 }}
              >
                <span className="text-[#98cca5]">One</span> System.<br />
                <span className="text-[#98cca5]">Limitless</span> Control.
              </motion.p>
              <motion.p
                className="mb-14 text-lg font-normal text-[#A4A5A6] md:text-2xl"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.75, ease: 'easeOut', delay: 0.35 }}
              >
                Install once, customize forever. Add, swap, or upgrade modules whenever you want — LIMI evolves with you, not the other way around.
              </motion.p>
              <motion.button
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('plug-play-section');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="inline-flex items-center justify-center rounded-md border-2 border-transparent bg-[#6B6C70] px-4 py-2 text-base font-regular text-white transition-colors hover:border-[#6B6C70] hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-offset-2 md:text-lg"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, ease: 'easeOut', delay: 0.45 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore our modules
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ModulesShowcase;
