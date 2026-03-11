"use client";

import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      title: "CONNECT",
      text: "Mount the base module to any surface — ceiling, wall, floor, or table. One universal system, no specialized tools, no rewiring required."
    },
    {
      title: "CONFIGURE",
      text: "Snap in the modules you want — light, sense, or both. Choose your AI capabilities, set your preferences, and make the space yours."
    },
    {
      title: "CONTROL",
      text: "Your space comes alive. Interact by voice, gesture, or touch. Everything processes locally on your LIMI Hub — private, fast, and entirely under your control."
    }
  ];

  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold tracking-wider mb-4">
            HOW IT WORKS
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
            Three steps to a space that thinks. No contractors. No complexity. Just plug, snap, and take control.
          </p>
        </motion.div>

        {/* Stepper Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Steps */}
          <div className="relative">
            {/* Desktop: Horizontal layout */}
            <div className="hidden md:block">
              {/* Horizontal Line */}
              <div className="absolute top-8 left-0 right-0 h-0.5 bg-gray-700"></div>
              
              <div className="relative grid grid-cols-3 gap-8">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    className="text-left"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: index * 0.1, 
                      ease: "easeOut" 
                    }}
                  >
                    {/* Circle with number */}
                    <motion.div 
                      className="w-16 h-16 mx-auto mb-6 bg-gray-900 rounded-full border-2 border-gray-600 flex items-center justify-center relative"
                      whileHover={{ scale: 1.1, borderColor: "#98CCA5" }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-lg font-bold text-gray-300">{String(index + 1).padStart(2, '0')}</span>
                    </motion.div>
                    
                    {/* Step Title */}
                    <motion.h3 
                      className="text-sm font-semibold mb-3 tracking-wide"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ 
                        duration: 0.2, 
                        delay: index * 0.1 + 0.2, 
                        ease: "easeOut" 
                      }}
                    >
                      {step.title}
                    </motion.h3>
                    
                    {/* Step Description */}
                    <motion.p 
                      className="text-gray-400 leading-relaxed text-xs px-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ 
                        duration: 0.2, 
                        delay: index * 0.1 + 0.3, 
                        ease: "easeOut" 
                      }}
                    >
                      {step.text}
                    </motion.p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile: Vertical layout */}
            <div className="md:hidden">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="flex items-start mb-8 last:mb-0"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: index * 0.1, 
                    ease: "easeOut" 
                  }}
                >
                  {/* Left side: Stepper */}
                  <div className="flex flex-col items-center mr-4">
                    {/* Circle with number */}
                    <motion.div 
                      className="w-12 h-12 bg-gray-900 rounded-full border-2 border-gray-600 flex items-center justify-center relative z-10"
                      whileHover={{ scale: 1.1, borderColor: "#98CCA5" }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-sm font-bold text-gray-300">{String(index + 1).padStart(2, '0')}</span>
                    </motion.div>
                    
                    {/* Vertical line (except for last item) */}
                    {index < steps.length - 1 && (
                      <div className="w-0.5 h-16 bg-gray-700 mt-2"></div>
                    )}
                  </div>
                  
                  {/* Right side: Content */}
                  <div className="flex-1 text-left">
                    {/* Step Title */}
                    <motion.h3 
                      className="text-sm font-semibold mb-2 tracking-wide"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ 
                        duration: 0.2, 
                        delay: index * 0.1 + 0.2, 
                        ease: "easeOut" 
                      }}
                    >
                      {step.title}
                    </motion.h3>
                    
                    {/* Step Description */}
                    <motion.p 
                      className="text-gray-400 leading-relaxed text-xs"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ 
                        duration: 0.2, 
                        delay: index * 0.1 + 0.3, 
                        ease: "easeOut" 
                      }}
                    >
                      {step.text}
                    </motion.p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
