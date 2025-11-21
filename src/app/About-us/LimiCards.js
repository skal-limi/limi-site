"use client";

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function LIMICards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const container = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

 const item = {
  hidden: { 
    y: -80,
    opacity: 0,
  },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      damping: 12,
      stiffness: 100,
      mass: 0.8,
      delay: i * 0.15,
    },
  }),
  hover: {
    y: -6,
    transition: { 
      type: "tween",
      ease: [0.25, 0.1, 0.25, 1],
      duration: 0.28
    }
  }
};


  // Long descriptions to replace content on hover
  const fullText = [
    {
      title: "Learn the space",
      desc:
        "Every LIMI Hub continuously studies the light, sound, temperature and movement of its environment. It adapts seamlessly to the occupants rhythm by learning spatial patterns."
    },
    {
      title: "Interpret the context",
      desc:
        "The system doesn’t just detect — it interprets. LIMI transforms raw sensor data into awareness, recognizing occupant intent and mood for natural-feeling, intuitive responses."
    },
    {
      title: "Modulate intelligently",
      desc:
        "From light tone to sound and temperature, LIMI modulates each environmental element with precision, shaping comfortable or focus-oriented atmospheres based on activity."
    },
    {
      title: "Integrate seamlessly",
      desc:
        "LIMI blends into architecture effortlessly. It becomes part of the space — bringing intelligence without intrusion and merging naturally into walls and ceilings."
    }
  ];

  const items = [
    { letter: "L", label: "Learn" },
    { letter: "I", label: "Interpret" },
    { letter: "M", label: "Modulate" },
    { letter: "I", label: "Integrate" },
  ];

  return (
    <section ref={ref} className="w-full bg-black py-20 overflow-hidden">
      <motion.div 
        className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 px-6"
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
      >
        {items.map((itemData, idx) => (
          <HoverCard 
            key={idx}
            idx={idx}
            itemData={itemData}
            anim={item}
            inView={isInView}
            full={fullText[idx]}
          />
        ))}
      </motion.div>
    </section>
  );
}


// -----------------------------
//     INDIVIDUAL CARD
// -----------------------------

function HoverCard({ idx, itemData, anim, full, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      custom={idx}
      variants={anim}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      whileHover="hover"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="
        h-72 sm:h-80 
        rounded-xl 
        bg-gradient-to-b from-[#1A1A1A] to-black 
        border border-white/10 
        flex flex-col items-center justify-center
        text-white relative overflow-hidden
        cursor-pointer
        group
        shadow-[0_8px_30px_rgba(0,0,0,0.3)]
        hover:shadow-[0_0_25px_5px_rgba(152,204,165,0.4)]
        transition-shadow duration-300
      "
    >
     
      

      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/80 to-transparent"
        initial={{ opacity: 0.8 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* CONTENT SWAP — keeps original design */}
      <div className="h-40 flex items-center justify-center px-4 text-center">
        {/* Default LETTER + label */}
        <motion.div
          animate={{ opacity: hovered ? 0 : 1, scale: hovered ? 0.9 : 1 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col items-center"
        >
          <h2 className="text-3xl font-semibold tracking-widest">
            {itemData.letter}
          </h2>
          <p className="mt-2 text-xs tracking-wide text-white/70">
            {itemData.label}
          </p>
        </motion.div>

        {/* Hover PARAGRAPH */}
        <motion.div
          className="absolute px-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <h3 className="text-sm font-semibold mb-2">{full.title}</h3>
          <p className="text-[11px] text-white/70 leading-relaxed">
            {full.desc}
          </p>
        </motion.div>
      </div>

    </motion.div>
  );
}
