"use client";

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, useInView, useAnimation } from 'framer-motion';
import Image from "next/image";
import VectorLeft from "@/assets/images/Vector-left.png";
import VectorCenter from "@/assets/images/Vector-center.png";
import VectorRight from "@/assets/images/Vector-right.png";

export default function ValuesSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const controls = useAnimation();
  const searchParams = useSearchParams();
  const hasScrolled = useRef(false);

  useEffect(() => {
    const scrollToSection = searchParams.get('scrollTo') === 'values' && !hasScrolled.current;
    
    if (scrollToSection && sectionRef.current) {
      hasScrolled.current = true;
      
      // Add a class to start the transition
      sectionRef.current.classList.add('scroll-highlight');
      
      // Calculate the position to scroll to
      const element = sectionRef.current;
      const headerOffset = 80; // Adjust this value based on your header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      // Smooth scroll to the element
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Remove highlight after animation
      const timer = setTimeout(() => {
        if (sectionRef.current) {
          sectionRef.current.classList.remove('scroll-highlight');
        }
        // Update URL without the scroll parameter
        window.history.replaceState({}, '', window.location.pathname);
      }, 2000); // Match this with the CSS transition duration

      return () => {
        clearTimeout(timer);
        if (sectionRef.current) {
          sectionRef.current.classList.remove('scroll-highlight');
        }
      };
    }
  }, [searchParams]);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        delay: 0.2
      }
    },
    hover: {
      y: -10,
      transition: { duration: 0.3 }
    }
  };
  return (
    <section 
      id="values-section" 
      ref={sectionRef}
      className="w-full bg-white py-20 px-6 flex justify-center overflow-hidden"
    >
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE TEXT */}
        <motion.div 
          className="space-y-10"
          variants={container}
          initial="hidden"
          animate={controls}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-semibold text-black leading-snug"
            variants={item}
          >
            We value Freedom,<br /> Control & Privacy.
          </motion.h2>

          {/* ITEM 1 */}
          <motion.div 
            className="space-y-3"
            variants={item}
          >
            <motion.h3 
              className="font-semibold text-lg"
              whileHover={{ x: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Interchangeability
            </motion.h3>
            <p className="text-[13px] text-black/70 max-w-md">
              Swap your hardware or AI in under 10 seconds<br />
              Do it by voice – Switch to the latest Vision module – or with
              a single click.
            </p>
            <div className="h-[1px] bg-black/10 w-full"></div>
          </motion.div>

          {/* ITEM 2 */}
          <motion.div 
            className="space-y-3"
            variants={item}
          >
            <motion.h3 
              className="font-semibold text-lg"
              whileHover={{ x: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Privacy
            </motion.h3>
            <p className="text-[13px] text-black/70 max-w-md">
              Process Locally. Connect intentionally.<br />
              Whether you're looking to improve your business skills, expand
              your knowledge, or learn new languages — we've got you covered.
            </p>
            <div className="h-[1px] bg-black/10 w-full"></div>
          </motion.div>

          {/* ITEM 3 */}
          <motion.div 
            className="space-y-3"
            variants={item}
          >
            <motion.h3 
              className="font-semibold text-lg"
              whileHover={{ x: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Control
            </motion.h3>
            <p className="text-[13px] text-black/70 max-w-md">
              Voice. Gesture. Touch.<br />
              However you prefer to interact, your space listens only when
              it should.
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE CARD */}
        <motion.div 
          className="flex justify-center md:justify-end relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ 
            opacity: 1, 
            x: 0,
            transition: { 
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: 0.3
            }
          }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            className="
              w-[280px] 
              h-[380px] 
              md:w-[350px] 
              md:h-[460px]
              bg-[#A3DDAE]
              rounded-2xl
              shadow-[0_20px_50px_rgba(0,0,0,0.08)]
              relative
              overflow-hidden
            "
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover="hover"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.4 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <Image 
                src={VectorLeft} 
                alt="" 
                width={180}
                height={180}
                className="absolute bottom-0 left-0 mix-blend-overlay"
                priority
              />
            </motion.div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.4 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <Image 
                src={VectorRight} 
                alt="" 
                width={180}
                height={180}
                className="absolute top-0 right-0 mix-blend-overlay"
                priority
              />
            </motion.div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              <Image 
                src={VectorCenter} 
                alt="" 
                width={200}
                height={200}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mix-blend-soft-light"
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
