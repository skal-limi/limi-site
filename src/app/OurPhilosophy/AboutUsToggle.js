"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";;
import LIMICards from "./LimiCards";
import OurPhilosophy from "./ValuesSection";
import OurStorySection from "./StorySection";

export default function AboutUsToggle() {
  const [currentSection, setCurrentSection] = useState("values"); // values, limi, story
  const searchParams = useSearchParams();

  // Handle URL parameter for automatic navigation
  useEffect(() => {
    const scrollTo = searchParams.get("scrollTo");
    if (scrollTo === "story") {
      setCurrentSection("story");
    }
  }, [searchParams]);

  const navigateToSection = (section) => {
    setCurrentSection(section);
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {currentSection === "values" && (
          <motion.div
            key="values"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <OurPhilosophy onNavigate={navigateToSection} />
          </motion.div>
        )}
        
        {currentSection === "limi" && (
          <motion.div
            key="limi"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <LIMICards onNavigate={navigateToSection} />
          </motion.div>
        )}
        
        {currentSection === "story" && (
          <motion.div
            key="story"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <OurStorySection onNavigate={navigateToSection} />

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
