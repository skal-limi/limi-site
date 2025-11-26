"use client";

import { motion } from 'framer-motion';
import { AiOutlineMail, AiOutlinePhone, AiOutlineEnvironment } from "react-icons/ai";
import ShaderBackground from './ShaderBackground';


// Animation Variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function ContactSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">

      {/* 🌌 BACKGROUND SHADER UNDER CONTACT SECTION */}
      <ShaderBackground />

      <motion.div 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 w-full min-h-screen text-white flex items-start pt-32 pb-16 px-4 sm:px-6 lg:px-8"
      >
        <motion.div 
          variants={container}
          className="max-w-4xl md:max-w-5xl lg:max-w-6xl w-full mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-16"
        >

          {/* LEFT CONTENT */}
          <motion.div variants={container} className="w-full lg:w-1/2 space-y-3 sm:space-y-4 md:space-y-5 text-center lg:text-left">
            
            <motion.p variants={item} className="text-sm text-[#A6E6B3] uppercase tracking-wider">
              Contact
            </motion.p>

            <motion.h2 variants={item} className="text-3xl sm:text-4xl md:text-[2.8rem] lg:text-5xl font-semibold leading-tight">
              Don't hesitate <br /> to reach out
            </motion.h2>

            <motion.p variants={item} className="text-white/95 max-w-md text-sm sm:text-[0.95rem] md:text-base leading-relaxed">
              Have a question about LIMI products, need support, or interested in partnership?
              <br /><br />
              Our team is here to help — whether you're exploring modular lighting, need setup assistance,
              troubleshooting, or wish to collaborate.
            </motion.p>

            {/* CONTACT DETAILS */}
            <motion.div variants={item} className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-white/95">
                <AiOutlineMail className="text-[#A6E6B3] text-xl" />
                hello@limi.co
              </div>

              <div className="flex items-center gap-3 text-white/95">
                <AiOutlinePhone className="text-[#A6E6B3] text-xl" />
                (324) 555-0108
              </div>

              <div className="flex items-center gap-3 text-white/95">
                <AiOutlineEnvironment className="text-[#A6E6B3] text-xl" />
                123 Tech Park, London, UK
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE FORM */}
          <div className="w-full lg:w-1/2 flex justify-center mt-8 lg:mt-0">
            <form className="
              w-full max-w-full sm:max-w-md 
              bg-white text-black 
              rounded-2xl p-5 sm:p-6 md:p-8 
              shadow-[0_20px_50px_rgba(0,0,0,0.25)]
              relative z-10
            ">
              <div className="space-y-4">
                <input type="text" placeholder="Your name" className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 rounded-lg border border-gray-200 text-sm focus:outline-none" />
                <input type="email" placeholder="Your email" className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 rounded-lg border border-gray-200 text-sm focus:outline-none" />
                <textarea rows="4" placeholder="Message" className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 rounded-lg border border-gray-200 text-sm focus:outline-none resize-none" />
                <button className="w-full mt-2 py-3 rounded-full bg-black text-white text-sm font-medium hover:opacity-80 transition">
                  Send Message
                </button>
              </div>
            </form>
          </div>

        </motion.div>
      </motion.div>
    </section>
  );
}
