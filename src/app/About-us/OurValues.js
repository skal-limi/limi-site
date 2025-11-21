"use client";

import { motion } from "framer-motion";
import { FaStar, FaSync, FaBolt } from "react-icons/fa";

export default function OurValues() {
  const values = [
    {
      icon: <FaStar className="text-white text-xl" />,
      title: "Intelligent Innovation",
      text: "Our platform combines style with intelligence, creating a lighting ecosystem that grows with your needs and preferences."
    },
    {
      icon: <FaSync className="text-white text-xl" />,
      title: "Adaptability",
      text: "LIMI lighting moves with you—across trends and lifestyles—through swappable components that update effortlessly without rewiring or tools."
    },
    {
      icon: <FaBolt className="text-white text-xl" />,
      title: "Seamless Integration",
      text: "Our universal connector system and precision-engineered mounting bracket enable updates and transformations without compromising."
    }
  ];

  return (
    <section className="w-full bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="inline-block mb-4"
        >
          <span className="px-4 py-1 text-sm rounded-full bg-[#0F3D2E] text-white/90">
            Our Values
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-medium text-[#0F0F0F] leading-snug"
        >
          our values guide every <br /> decision we make
        </motion.h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          {values.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.2, // stagger
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="bg-white shadow-[0_0_20px_rgba(0,0,0,0.05)] rounded-2xl p-8 border border-gray-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0F3D2E] flex items-center justify-center mx-auto mb-6">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-[#0F0F0F] mb-3">
                {item.title}
              </h3>

              <p className="text-black/60 text-sm leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
