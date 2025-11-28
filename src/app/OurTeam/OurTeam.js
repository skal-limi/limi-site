"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function TeamSection() {
  const team = [
    { role: "Founder", name: "Umer Asif" },
    { role: "Co-Founder", name: "Karen Law" },
    { role: "Co-Founder", name: "Shahrukh Ahmed" },
    { role: "Co-Founder", name: "Julia Lee" },
  ];

  // Parent animation for stagger
  const container = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
        ease: "easeOut",
      }
    }
  };

  // Each card animation
  const card = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="w-full pt-20 px-8 md:px-20 lg:px-28 font-[poppins] bg-white">

      {/* Title animation */}
      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-[38px] text-black font-semibold mb-16"
      >
        Meet Our Team
      </motion.h1>

      {/* Staggered Grid Animation */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 place-items-center w-full"
      >
        {team.map((member, i) => (
          <motion.div
            key={i}
            variants={card}
            whileHover={{ scale: 1.05, y: -6 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="
              relative w-[260px] h-[380px]
              bg-gradient-to-b from-[#8a88a8] to-[#262533]
              rounded-sm shadow-md flex flex-col justify-end pb-6 
              text-center text-white select-none cursor-pointer
            "
          >
            <p className="text-sm opacity-70 mb-1">{member.role}</p>
            <p className="text-lg font-medium">{member.name}</p>

            <div className="
              absolute inset-0 flex items-center justify-center 
              text-white text-lg opacity-80 pointer-events-none
            ">
              Photo
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="w-full h-[2px] bg-gray-300 mt-20"></div>
    </section>
  );
}
