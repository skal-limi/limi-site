"use client";

import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";

// Lazy Load Components
const ContactSection = lazy(() => import("./Banner"));
const FAQSection = lazy(() => import("./FAQsection"));

export default function ContactUsPage() {
  return (
    <div className="w-full bg-black text-white">
      
      {/* GLOBAL PAGE FADE-IN */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* PAGE WRAPPER */}
        <Suspense
          fallback={
            <div className="w-full h-screen flex items-center justify-center text-white/70 text-lg">
              Loading…
            </div>
          }
        >
          {/* CONTACT SECTION WITH SMOOTH ENTRANCE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <ContactSection />
          </motion.div>

          {/* FAQ SECTION WITH SMOOTH ENTRANCE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <FAQSection />
          </motion.div>
        </Suspense>
      </motion.div>
    </div>
  );
}
