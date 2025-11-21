
import { motion } from 'framer-motion';
import Image from "next/image";
import missionImage from "@/assets/images/mission.png"; // replace with your actual image path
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
  hidden: { opacity: 0, y: 30 },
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
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function MissionSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="w-full bg-white py-16 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Image Card - Order changes on mobile */}
          <motion.div 
            className="order-2 lg:order-1"
            variants={imageVariants}
          >
           
              <Image
                src={missionImage}
                alt="LIMI Mission"
                width={600}
                height={450}
                className="w-full h-auto object-cover"
                priority
              />
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#A6E6B3]/30 rounded-xl rotate-12 z-10 hidden md:block" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-[#A6E6B3]/30 rounded-xl -rotate-6 z-10 hidden md:block" />
         
          </motion.div>

          {/* Content */}
          <motion.div 
            className="space-y-6 order-1 lg:order-2"
            variants={container}
          >
            <motion.h2 
              variants={item}
              className="text-3xl sm:text-4xl font-bold text-gray-900"
            >
              Our <span className="text-[#A6E6B3]">Mission</span>
            </motion.h2>

            <motion.div variants={item} className="space-y-6">
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                Founded in 2024, LIMI was created with a clear vision: to build lighting 
                that evolves with you. We believe lighting should adapt to your needs—
                not the other way around. No rewiring. No tools. No downtime.
              </p>

              <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                We aim to deliver a modular, future-ready platform that empowers users 
                to transform their spaces effortlessly. With smart design, swappable 
                components, and our one-of-a-kind mounting system, LIMI redefines what 
                lighting can be.
              </p>
            </motion.div>

            {/* Additional visual element */}
            <motion.div 
              variants={item}
              className="flex items-center space-x-4 pt-4"
            >
              <div className="w-12 h-1 bg-[#A6E6B3] rounded-full"></div>
              <span className="text-sm font-medium text-gray-500">Innovation in every detail</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
