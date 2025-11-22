"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Lorem ipsum dolor sit amet consectetur. Sollicitudin neque.",
    a: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
  },
  {
    q: "Lorem ipsum dolor sit amet consectetur. Faucibus ultricies.",
    a: "Lorem ipsum dolor sit amet consectetur. Mattis se lacus pharetra vitae sed lorem accumsan dictum et. Ultrices magna sed leo morbi odio pulvinar non non. Donec sagittis amet adipiscing dignissim habitasse id. Lectus.",
  },
  {
    q: "Lorem ipsum dolor sit amet consectetur. Urna turpis duis.",
    a: "Lorem ipsum dolor sit amet consectetur urna turpis.",
  },
  {
    q: "Lorem ipsum dolor sit amet consectetur. Et elementum morbi.",
    a: "Lorem ipsum dolor sit amet consectetur elementum morbi.",
  },
  {
    q: "Lorem ipsum dolor sit amet consectetur. Consectetur.",
    a: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="w-full bg-[#f8f8f8] py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-4xl font-semibold text-[#111] leading-tight mb-6">
            Frequently asked <br /> questions
          </h2>
          <motion.p
            className="text-gray-500 max-w-sm mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Eu ut turpis amet id in magna fames diam. Quisque eras ut enim id
            felis a venenatis nec.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="bg-[#98CCA5] text-black px-6 py-3 rounded-full text-sm font-medium shadow-md hover:opacity-90"
          >
            Contact Us
          </motion.button>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.1 * i, ease: "easeOut" }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex justify-between items-center px-6 py-4 text-left"
                >
                  <span className="font-medium text-black text-sm md:text-base flex-1">
                    {item.q}
                  </span>
                  <motion.div
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center transition-all duration-300"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.15, ease: "easeInOut" }}
                  >
                    {isOpen ? <Minus size={16} className="text-black" /> : <Plus size={16} className="text-black" />}
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
                      animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
                      exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      className="px-6 pb-4 text-gray-600 text-sm leading-relaxed overflow-hidden"
                    >
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
