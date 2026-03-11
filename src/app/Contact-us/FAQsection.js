"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamic modal import (same as before)
const GetInTouchModal = dynamic(
  () =>
    import("../limi_version_final/components/FutureSection").then(
      (mod) => mod.GetInTouchModal
    ),
  { ssr: false }
);

const faqs = [
  {
    id: "faq1",
    q: "What is LIMI?",
    a: "LIMI is a modular AI infrastructure for physical spaces. It embeds intelligence into your environment — through surfaces like ceilings, walls, floors, and tables — so you can interact with AI without screens, completely on your terms.",
  },
  {
    id: "faq2",
    q: "How does installation work?",
    a: "Mount the base module to any surface, then snap in the modules you need — light, sense, or both. No rewiring, no specialized tools. The entire process takes minutes, and you can swap or upgrade modules in under 10 seconds.",
  },
  {
    id: "faq3",
    q: "Is my data private?",
    a: "Absolutely. Everything processes locally on your LIMI Hub within your own network. No data leaves your space unless you explicitly choose to enable cloud features. Your space, your data, your control.",
  },
  {
    id: "faq4",
    q: "Can I customize LIMI to my needs?",
    a: "That's the whole point. LIMI is designed for unlimited modularity — choose which modules to install, which AI capabilities to enable, and how your space looks and behaves. LIMI is what you want it to be.",
  },
  {
    id: "faq5",
    q: "What spaces does LIMI work in?",
    a: "Anywhere. Homes, offices, hotels, retail stores, senior care facilities — any space with a surface can become intelligent with LIMI. The same modular system works across every environment.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleFAQ = useCallback(
    (index) => {
      setOpenIndex(openIndex === index ? null : index);
    },
    [openIndex]
  );

  return (
    <section id="faq" className="w-full bg-[#f8f8f8] py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-[#111] leading-tight mb-6">
            Frequently asked <br /> questions
          </h2>

          <motion.p
            className="text-gray-600 max-w-md mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Find answers to common questions about LIMI's modular AI
            platform. Can't find what you're looking for? Feel free to reach
            out to our team.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            onClick={() => setIsModalOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#98CCA5] text-black px-8 py-3.5 rounded-full text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-0"
          >
            Contact Us
          </motion.button>
        </motion.div>

        {/* FAQ LIST */}
        <div className="space-y-3" role="region" aria-label="FAQ List">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                {/* FAQ BUTTON */}
                <button
                  onClick={() => toggleFAQ(i)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-0"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-black text-sm md:text-base flex-1 pr-4 leading-relaxed">
                    {item.q}
                  </span>

                  <motion.div
                    animate={{
                      rotate: isOpen ? 180 : 0,
                      backgroundColor: isOpen ? "#98CCA5" : "#f3f4f6",
                    }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full"
                  >
                    {isOpen ? (
                      <Minus size={16} className="text-black" />
                    ) : (
                      <Plus size={16} className="text-gray-700" />
                    )}
                  </motion.div>
                </button>

                {/* ANIMATED ANSWER */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.3 },
                        opacity: { duration: 0.2 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* MODAL */}
      <GetInTouchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
