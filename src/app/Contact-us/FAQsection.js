"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const accordionItem = {
  hidden: { opacity: 0, y: 10 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * i,
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(1);

  const faqs = [
    {
      q: "What services do you offer?",
      a: "We provide a comprehensive suite of AI-powered solutions including machine learning model development, natural language processing, computer vision, and predictive analytics. Our services are tailored to help businesses leverage AI for growth and efficiency.",
    },
    {
      q: "How can I get started with your services?",
      a: "Getting started is simple! Just reach out through our contact form, and one of our AI specialists will schedule a consultation to understand your needs and propose the best solution for your business.",
    },
    {
      q: "What industries do you specialize in?",
      a: "Our AI solutions are versatile and can be applied across various industries including healthcare, finance, e-commerce, manufacturing, and more. We customize our approach based on your specific industry requirements.",
    },
    {
      q: "How do you ensure data privacy and security?",
      a: "We take data security very seriously. All data is encrypted both in transit and at rest. We comply with major data protection regulations including GDPR and implement strict access controls and regular security audits.",
    },
    {
      q: "What kind of support do you provide after implementation?",
      a: "We offer comprehensive post-implementation support including 24/7 monitoring, regular updates, and dedicated technical support. Our team is always available to address any questions or concerns you might have.",
    },
    {
      q: "What is your pricing model?",
      a: "Our pricing is customized based on the scope and complexity of each project. We offer flexible engagement models including project-based pricing and retainer options. Contact us for a detailed quote.",
    },
  ];

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="w-full bg-[#F7F7F7] py-20 flex justify-center"
    >
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 px-6"
      >
        {/* LEFT TEXT SECTION */}
        <motion.div 
          variants={item}
          className="text-center md:text-left flex flex-col items-center md:items-start"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-black leading-tight mb-4">
            Frequently asked <br /> questions
          </h2>

          <p className="text-gray-600 max-w-md mb-6 text-sm mx-auto md:mx-0">
            Eu ut turpis amet id in magna fermentum diam. Quisque arcu sit enim id 
            nisl a venenatis nec.
          </p>

          <motion.button 
            whileHover={{ scale: 1.03, backgroundColor: '#89b896' }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            className="px-6 py-2 bg-[#98CCA5] text-black rounded-full text-sm hover:bg-[#89b896] transition-all w-fit"
          >
            Contact Us
          </motion.button>
        </motion.div>

        {/* RIGHT FAQ ACCORDION */}
        <motion.div className="space-y-3 w-full">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={accordionItem}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden w-full"
            >
              <motion.button
                onClick={() => toggle(i)}
                className="w-full flex justify-between items-center px-4 py-3 text-left"
                whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
                whileTap={{ backgroundColor: 'rgba(0,0,0,0.03)' }}
              >
                <span className="text-sm font-medium">
                  {faq.q}
                </span>

                <motion.span
                  animate={openIndex === i ? 'open' : 'closed'}
                  variants={{
                    open: { rotate: 180 },
                    closed: { rotate: 0 }
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {openIndex === i ? (
                    <Minus size={18} className="text-gray-700" />
                  ) : (
                    <Plus size={18} className="text-gray-700" />
                  )}
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {openIndex === i && faq.a && (
                  <motion.div
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: 'auto' },
                      collapsed: { opacity: 0, height: 0 }
                    }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 text-xs text-gray-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
