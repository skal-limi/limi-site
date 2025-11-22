import { motion } from 'framer-motion';
import Image from 'next/image';
import heroImage from '@/assets/images/About-us-hero.png';
import { useInView } from 'react-intersection-observer';

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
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

const imageVariants = {
  hidden: { opacity: 0, x: 100 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const Banner = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div id="story" className="relative bg-[#0A0A0A] text-white py-20 md:py-28 lg:py-32 overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute bottom-0 left-0 right-0 h-20 bg-repeat-x"
        style={{
          backgroundImage: 'radial-gradient(circle, #1E1E1E 1px, transparent 1px)',
          backgroundSize: '16px 16px',
          opacity: 0.25,
        }}
      />

      {/* Centered Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
          {/* Text Content */}
          <motion.div 
            ref={ref}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={container}
            className="lg:w-1/2 text-center lg:text-left"
          >
            <motion.span 
              variants={item}
              className="inline-block text-[#A6E6B3] text-xs font-medium mb-3 tracking-wider"
            >
              ABOUT US
            </motion.span>

            <motion.h1 
              variants={item}
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6"
            >
              We're Not a Light Company <br />
              We're a Platform of <span className="text-[#A6E6B3]">AI.</span>
            </motion.h1>

            <motion.p 
              variants={item}
              className="text-gray-300 text-base mb-5 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              We began with light because every space already has one - 
              and that's the perfect foundation for intelligence. But what 
              we're building goes far beyond illumination.
            </motion.p>

            <motion.p 
              variants={item}
              className="text-gray-300 text-base max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              LIMI AI is a platform that lets you install, upgrade, and orchestrate 
              any form of ambient intelligence — from voice and motion to full spatial 
              awareness — using the same modular infrastructure.
            </motion.p>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            className="lg:w-1/2 flex justify-center"
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={imageVariants}
          >
            <div className="relative w-full max-w-sm">
              {/* Main Image */}
              <div className="relative rounded-xl overflow-hidden shadow-xl z-20">
                <Image
                  src={heroImage}
                  alt="LIMI AI Platform"
                  width={420}
                  height={520}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-white/20 rounded-xl rotate-12 z-10 hidden md:block" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-white/20 rounded-xl -rotate-6 z-10 hidden md:block" />

              {/* Glow */}
              <div className="absolute -inset-6 bg-gradient-to-r from-[#A6E6B3]/15 to-[#A6E6B3]/5 rounded-full blur-2xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
