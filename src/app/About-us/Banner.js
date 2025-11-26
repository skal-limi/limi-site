import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import heroImage from "@/assets/images/About-us-hero.png";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } }
};

const imageVariants = {
  hidden: { opacity: 0, x: 100 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9 } }
};

export const Banner = () => {

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
  // Load particles.js dynamically for Next.js
  const loadParticles = async () => {
    if (typeof window === "undefined") return;
    
    try {
      // Import particles.js
      await import("particles.js");
      
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        // Check if particlesJS is available on window
        if (window.particlesJS) {
          window.particlesJS("particles-js", {
            particles: {
              number: { value: 120, density: { enable: true, value_area: 1000 }},
              color: { value: "#ffffff" }, // WHITE particles
              opacity: { value: 0.6 },
              size: { value: 2, random: true },
              line_linked: {
                enable: true,
                distance: 150,
                color: "#ffffff", // WHITE connecting lines
                opacity: 0.4,
                width: 1
              },
              move: {
                enable: true,
                speed: 1.5,
                direction: "none",
                out_mode: "out"
              }
            },
            retina_detect: true,
            interactivity: {
              events: { onhover: { enable: true, mode: "grab" } },
            }
          });
          console.log("Particles initialized successfully");
        } else {
          console.error("particlesJS not available on window");
        }
      }, 100);
    } catch (error) {
      console.error("Failed to load particles.js:", error);
    }
  };

  loadParticles();
}, []);

  return (
 <article id="story"
  className="relative bg-[#0A0A0A] text-white py-24 overflow-hidden min-h-[600px]"
>
  <div id="particles-js" className="absolute inset-0 h-full w-full opacity-70 pointer-events-none" style={{ zIndex: 1 }} />



      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16">

          {/* TEXT */}
          <motion.section
            ref={ref}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={container}
            className="lg:w-1/2 text-center lg:text-left"
          >
            <motion.span variants={item} className="text-[#A6E6B3] text-xs font-semibold mb-3 block tracking-wider">
              ABOUT US
            </motion.span>

            <motion.h1 variants={item} className="text-4xl lg:text-5xl font-bold leading-snug mb-6">
              We're Not a Light Company <br/>
              We're a Platform of <span className="text-[#A6E6B3]">AI.</span>
            </motion.h1>

            <motion.p variants={item} className="text-gray-300 mb-5 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              We began with light because every space already has one — 
              the perfect foundation for intelligence. But we aim far past illumination.
            </motion.p>

            <motion.p variants={item} className="text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              LIMI AI lets you install, upgrade, and orchestrate layers of ambient awareness — 
              from motion to spatial cognition — all on a single modular system.
            </motion.p>
          </motion.section>

          {/* IMAGE */}
          <motion.section
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={imageVariants}
            className="lg:w-1/2 flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              <div className="rounded-xl overflow-hidden shadow-xl relative z-20">
                <Image src={heroImage} alt="LIMI AI Platform" priority className="w-full" />
              </div>

              <div className="absolute -inset-6 rounded-full blur-2xl bg-[#A6E6B3]/20 -z-10" />
            </div>
          </motion.section>

        </div>
      </div>
    </article>
  );
};
