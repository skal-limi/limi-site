"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import ValuesSection from "../About-us/ValuesSection";
import LIMICards from "../About-us/LimiCards";
import StorySection from "./StorySection";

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
            <ValuesSection />
            {/* Mission button */}
            <div className="w-full flex justify-end px-6 md:px-16 pb-20 ">
              <button
                onClick={() => navigateToSection("limi")}
                className="group relative px-6 py-3 bg-gradient-to-r from-[#90C29E] to-[#7FB089] text-white rounded-full font-poppins-medium text-[16px] flex items-center hover:from-[#7FB089] hover:to-[#6FA078] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Our Mission
                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">›</span>
                <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            </div>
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
            <LIMICards />
            <div className="w-full flex justify-between px-6 md:px-16 pb-20">
              {/* Back button */}
              <button
                onClick={() => navigateToSection("values")}
                className="group relative px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-full font-poppins-medium text-[16px] flex items-center hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span className="mr-2 transition-transform duration-300 group-hover:-translate-x-1">‹</span> 
                Back to Our Philosophy
                <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
              
              {/* Story button */}
              <button
                onClick={() => navigateToSection("story")}
                className="group relative px-6 py-3 bg-gradient-to-r from-[#90C29E] to-[#7FB089] text-white rounded-full font-poppins-medium text-[16px] flex items-center hover:from-[#7FB089] hover:to-[#6FA078] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Our Story
                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">›</span>
                <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            </div>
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
            <StorySection />
            {/* Back button */}
            <div className="w-full flex justify-start px-6 md:px-16 pb-20">
              <button
                onClick={() => navigateToSection("limi")}
                className="group relative px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-full font-poppins-medium text-[16px] flex items-center hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span className="mr-2 transition-transform duration-300 group-hover:-translate-x-1">‹</span> 
                Back to Our Mission
                <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
