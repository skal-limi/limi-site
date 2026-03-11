"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { motion, AnimatePresence } from "framer-motion";

import P11 from "@/assets/images/p1-1.png";
import P12 from "@/assets/images/p1-2.png";
import P21 from "@/assets/images/p2-1.png";
import P22 from "@/assets/images/p2-2.png";
import P31 from "@/assets/images/p3-1.png";
import P32 from "@/assets/images/p3-2.png";

export default function ProductsSection() {
  const products = [
    {
      id: 1,
      title: "BASE MODULE",
      description:
        "The universal foundation for every surface. A single mounting system that works on ceilings, walls, floors, and tables — install once and build anything on top of it.",
      images: [P12, P11],
      offsetPattern: ["up", "normal"],
      services: [
        ["Universal port system", "Tool-free installation", "Ceiling, wall, floor, table"],
        ["Magnetic snap-in design", "Architectural-grade finish", "Future-proof infrastructure"],
      ],
    },
    {
      id: 2,
      title: "LIGHT MODULE",
      description:
        "AI-driven lighting that adapts to you — not the other way around. Swap in any light module and let it learn your preferences, mood, and rhythm.",
      images: [P21, P22],
      offsetPattern: ["normal", "up"],
      services: [
        ["Adaptive color temperature", "Circadian rhythm support", "Scene-aware automation"],
        ["Instant snap-in swap", "Energy-efficient LED", "Voice and gesture control"],
      ],
    },
    {
      id: 3,
      title: "SENSE MODULE",
      description:
        "Ambient sensors that give your space awareness — motion, presence, environment — all processed locally, all completely private.",
      images: [P31, P32],
      offsetPattern: ["up", "normal"],
      services: [
        ["Motion and presence detection", "Environmental monitoring", "Local data processing"],
        ["Privacy-first architecture", "No cloud dependency", "Real-time spatial awareness"],
      ],
    },
  ];

  return (
    <section className="w-full bg-white py-28 px-6 pr-8 md:pr-6">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-wider font-amenti">
            OUR MODULES
          </h2>
          <motion.p
            className="text-black/60 max-w-3xl mx-auto mt-5 leading-relaxed text-lg font-light"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
          >
            Three modules. One universal system. Snap in what you need — LIMI is what you make it.
          </motion.p>
        </motion.div>

        {products.map((p, index) => (
          <motion.div
            key={p.id}
            className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-28 items-start"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
          >
            {/* IMAGES */}
            <div
              className={`grid gap-6 ${
                p.id === 1
                  ? "grid-cols-[40%_60%]"
                  : p.id === 2
                  ? "grid-cols-[70%_30%]"
                  : p.id === 3
                  ? "grid-cols-[30%_70%]"
                  : "grid-cols-2"
              }`}
            >
              {p.images.map((img, i) => (
                <motion.div
                  key={i}
                  className={`rounded-lg overflow-hidden
                  ${
                    p.offsetPattern[i] === "up"
                      ? "-mt-10 md:-mt-16"
                      : "mt-0"
                  }
                `}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ 
                    duration: 0.25, 
                    delay: index * 0.05 + i * 0.02, 
                    ease: "easeOut" 
                  }}
                  whileHover={{ y: -10 }}
                >
                  <motion.div 
                    className="relative w-full h-[420px] rounded-xl shadow-md hover-lift"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: i * 0.2
                    }}
                  >
                    <Image
                      src={img}
                      alt={`${p.title} image ${i + 1}`}
                      className="w-full h-full object-cover"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* TEXT */}
            <motion.div 
              className="pt-4"
              initial={{ opacity: 0, x: p.id % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.25, delay: index * 0.05 + 0.1, ease: "easeOut" }}
            >
              <motion.h3 
                className="text-2xl font-semibold mb-5 tracking-wide font-amenti"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.2, delay: index * 0.05 + 0.15, ease: "easeOut" }}
              >
                {p.title}
              </motion.h3>

              <motion.p 
                className="text-black/70 leading-relaxed mb-8 text-[17px] font-light"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.2, delay: index * 0.05 + 0.2, ease: "easeOut" }}
              >
                {p.description}
              </motion.p>

              <motion.h4 
                className="font-semibold mb-4 tracking-wide font-amenti"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.2, delay: index * 0.05 + 0.25, ease: "easeOut" }}
              >
                Key features:
              </motion.h4>

              <motion.div 
                className="grid grid-cols-2 gap-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.2, delay: index * 0.05 + 0.3, ease: "easeOut" }}
              >
                {p.services.map((col, idx) => (
                  <motion.ul
                    key={idx}
                    className="space-y-3 text-black/70 list-disc ml-5 font-light text-[15px]"
                    initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ 
                      duration: 0.15, 
                      delay: index * 0.05 + 0.35 + idx * 0.02, 
                      ease: "easeOut" 
                    }}
                  >
                    {col.map((item, i) => (
                      <motion.li 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ 
                          duration: 0.1, 
                          delay: index * 0.05 + 0.4 + idx * 0.02 + i * 0.01, 
                          ease: "easeOut" 
                        }}
                        whileHover={{ x: 5, color: "#000" }}
                      >
                        {item}
                      </motion.li>
                    ))}
                  </motion.ul>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
