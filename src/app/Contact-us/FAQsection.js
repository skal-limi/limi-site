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
    q: "What services does LIMI AI offer?",
    a: "LIMI AI offers comprehensive AI solutions including machine learning models, natural language processing, computer vision, and custom AI development tailored to your business needs.",
  },
  {
    id: "faq2",
    q: "How long does it take to implement an AI solution?",
    a: "Implementation timelines vary based on complexity. Simple integrations can take 2-4 weeks, while comprehensive custom solutions typically require 2-3 months. We provide detailed timelines during consultation.",
  },
  {
    id: "faq3",
    q: "What industries do you serve?",
    a: "We serve various industries including healthcare, finance, retail, manufacturing, and technology. Our AI solutions are adaptable to any sector looking to leverage artificial intelligence.",
  },
  {
    id: "faq4",
    q: "Do you provide ongoing support and maintenance?",
    a: "Yes, we offer comprehensive support packages including 24/7 monitoring, regular updates, performance optimization, and technical assistance to ensure your AI solutions continue to perform optimally.",
  },
  {
    id: "faq5",
    q: "How do you ensure data security and privacy?",
    a: "We implement enterprise-grade security measures including encryption, access controls, and compliance with GDPR, HIPAA, and other regulations. Your data security is our top priority.",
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
            Find answers to common questions about our AI solutions and
            services. Can't find what you're looking for? Feel free to reach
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
