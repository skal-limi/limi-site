"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

import starIcon from "@/assets/images/star-icon.png";
import ecosystemIcon from "@/assets/images/ecosystem-icon.png";
import territoryIcon from "@/assets/images/territory-icon.png";
import marginsIcon from "@/assets/images/star-icon.png";
import designIcon from "@/assets/images/ecosystem-icon.png";
import futureIcon from "@/assets/images/territory-icon.png";

const features = [
  {
    title: "Revolutionary Product",
    desc: "A category-defining modular system that updates effortlessly — no rewiring, no tools, no downtime.",
    icon: starIcon,
  },
  {
    title: "Complete Ecosystem",
    desc: "A unified range including the Hub, Bolt System, bar lights, universal PowerTrack, and designer luminaires — all powered by one universal connector.",
    icon: ecosystemIcon,
  },
  {
    title: "Exclusive Territories",
    desc: "Secure protected distribution rights within your region, backed by targeted business development programs.",
    icon: territoryIcon,
  },
  {
    title: "Competitive Margins",
    desc: "Benefit from strong profit margins, performance incentives, and long-term earning potential.",
    icon: marginsIcon,
  },
  {
    title: "Design-Focused Innovation",
    desc: "Offer customers sculptural, architectural lighting with premium finishes, textures, and colors designed for every space.",
    icon: designIcon,
  },
  {
    title: "Future-Ready Platform",
    desc: "A system built for ongoing change — modular, upgradable, adaptable, and aligned with customizable modern living.",
    icon: futureIcon,
  },
];

const FeatureCard = ({ item, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 text-center"
    >
      <motion.div 
        className="flex justify-center mb-4"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{
          delay: index * 0.1 + 0.2,
          type: "spring",
          stiffness: 100
        }}
      >
        <Image
          src={item.icon}
          alt={item.title}
          width={40}
          height={40}
          className="opacity-90"
        />
      </motion.div>

      <motion.h3 
        className="text-lg font-semibold text-black mb-2"
        initial={{ y: 10, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{
          delay: index * 0.1 + 0.3,
          duration: 0.5
        }}
      >
        {item.title}
      </motion.h3>

      <motion.p 
        className="text-gray-600 text-sm leading-relaxed"
        initial={{ y: 10, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{
          delay: index * 0.1 + 0.4,
          duration: 0.5
        }}
      >
        {item.desc}
      </motion.p>
    </motion.div>
  );
};

export function Whylimi() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="bg-[#fafafa] py-20 px-6 sm:px-12 lg:px-24 overflow-hidden">
      {/* Section Tag */}
      <motion.div 
        className="text-center mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <span className="inline-block px-4 py-1 text-xs rounded-full bg-[#e7ede9] text-[#2b463c] font-medium tracking-wide">
          Our Values
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h2 
        className="text-center text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#111] mb-14"
        initial={{ opacity: 0, y: -10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Why Partner With LIMI?
      </motion.h2>

      {/* Card Grid */}
      <motion.div 
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        ref={ref}
      >
        {features.map((item, i) => (
          <FeatureCard key={i} item={item} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
