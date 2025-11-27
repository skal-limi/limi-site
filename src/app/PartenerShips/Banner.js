import { FiChevronRight } from "react-icons/fi";
import Image from "next/image";
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import elementGrid from "@/assets/images/Element.png";
import heroPortrait from "@/assets/images/Image.png";
import AnoAI from "@/components/animated-shader-background";


// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [0, -15, 0],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};
export const Banner = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <>
      <div className="fixed inset-0 -z-10">
        <AnoAI/>
      </div>
     <div className="min-h-screen text-white bg-transparent relative z-10">

        <section className="relative px-4 md:px-8 lg:px-16 pt-32 pb-16">
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 px-6 md:px-10 lg:px-16 py-16">
            <motion.div 
              ref={ref}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              variants={container}
              className="w-full lg:w-1/2 space-y-8"
            >
              <motion.h1 
                variants={item}
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight text-white"
              >
                Join the LIMI
                <br className="hidden sm:block" />
                <motion.span 
                  className="text-lime-200 inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { 
                    opacity: 1, 
                    y: 0,
                    transition: { 
                      delay: 0.3,
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1] 
                    } 
                  } : {}}
                >
                  Revolution
                </motion.span>
              </motion.h1>
              
              <motion.p 
                variants={item}
                className="text-base sm:text-lg text-white/80 max-w-lg leading-relaxed"
              >
                Become part of a global network bringing the future of modular, adaptive lighting to homes,
                businesses, and commercial spaces worldwide. As a LIMI distributor, you will help customers
                build a lighting ecosystem that evolves with them—across seasons, trends, and lifestyles.
              </motion.p>
              
              <motion.div 
                variants={item}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#1c1d21] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
                >
                  <span>Get started</span>
                  <motion.span
                    animate={{
                      x: [0, 4, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatType: "loop",
                    }}
                  >
                    <FiChevronRight className="text-lg" />
                  </motion.span>
                </motion.button>
              </motion.div>
            </motion.div>

            <div className="w-full lg:w-1/2 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { 
                  opacity: 1, 
                  scale: 1,
                  transition: { 
                    delay: 0.5,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1] 
                  } 
                } : {}}
                className="relative mx-auto w-full max-w-md"
              >
                <motion.div
                  variants={floatingAnimation}
                  initial="initial"
                  animate="animate"
                  className="pointer-events-none select-none absolute bottom-0 right-10 w-36 sm:w-48 lg:w-56 opacity-60"
                  style={{ top: "-12px", right: "-52px" }}
                >
                  <Image
                    src={elementGrid}
                    alt="Grid accent"
                    width={320}
                    height={360}
                    priority
                  />
                </motion.div>
                
                <motion.div
                  variants={floatingAnimation}
                  initial="initial"
                  animate="animate"
                  transition={{ delay: 0.5 }}
                  className="pointer-events-none select-none absolute w-32 sm:w-44 lg:w-56 opacity-70"
                  style={{ bottom: "-82px", left: "-52px" }}
                >
                  <Image
                    src={elementGrid}
                    alt="Grid accent"
                    width={320}
                    height={360}
                    priority
                  />
                </motion.div>

                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={inView ? { 
                    scale: 1, 
                    opacity: 1,
                    transition: { 
                      delay: 0.7,
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1] 
                    } 
                  } : {}}
                  className="absolute -z-10 right-8 bottom-0 w-[85%] h-[45%] rounded-[32px] bg-[#A6E6B3]" 
                />

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { 
                    opacity: 1, 
                    y: 0,
                    transition: { 
                      delay: 0.9,
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1] 
                    } 
                  } : {}}
                  className="relative z-20 flex justify-center"
                >
                  <Image
                    src={heroPortrait}
                    alt="LIMI partner"
                    priority
                    className="w-3/4 object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.35)]"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
       
      </section>
      </div>
    </>
  );
};
