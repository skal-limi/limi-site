"use client";

import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import elementGrid from "@/assets/images/Element.png";

const steps = [
  {
    title: "LIMI Connect Hub – In Production",
    subtitle: "Step 1: Foundation Setup",
    description: "The central brain that powers and unifies all LIMI products.",
  },
  {
    title: "LIMI App – In Production",
    subtitle: "Step 2: Intuitive Control",
    description:
      "The heart of the ecosystem—built for effortless setup, complete control, and continuous feature expansion.",
  },
  {
    title: "LIMI Adaptive – Testing Phase",
    subtitle: "Step 3: Smart Automation",
    description:
      "Lighting that responds to movement, time, and environment for a naturally intelligent experience.",
  },
  {
    title: "LIMI Sense AI – Development",
    subtitle: "Step 4: AI Intelligence",
    description:
      "An AI engine that learns user preferences to create fully personalized ambience.",
  },
  {
    title: "LIMI Modular+ – Concept Stage",
    subtitle: "Step 5: Extended Flexibility",
    description:
      "Next-generation modular components designed for even faster reconfiguration and creative freedom.",
  },
];

const AnimatedStep = ({ step, index, isMobile }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        transition: {
          delay: index * 0.15,
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1]
        }
      }}
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      className="relative pl-14"
    >
      {/* Step dot */}
      <motion.div 
        className="absolute left-6 -translate-x-1/2 top-[40%] -translate-y-1/2"
        initial={{ scale: 0 }}
        whileInView={{ 
          scale: 1,
          transition: { 
            delay: index * 0.15 + 0.1,
            type: "spring",
            stiffness: 260,
            damping: 20
          } 
        }}
        viewport={{ once: true }}
      >
        <div className="h-7 w-7 rounded-full bg-[#8bc799] text-white flex items-center justify-center text-xs font-semibold shadow-md">
          {index + 1}
        </div>
      </motion.div>

      {/* Image / Card */}
      <motion.div 
        className="w-full max-w-[260px] mx-auto rounded-3xl bg-[#a3ddab] aspect-square overflow-hidden shadow-[0_15px_40px_rgba(134,209,155,0.25)] mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ 
          opacity: 1, 
          y: 0,
          transition: {
            delay: index * 0.15,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1]
          }
        }}
        viewport={{ once: true }}
      >
        <Image
          src={elementGrid}
          alt="LIMI mobile element"
          className="w-full h-full object-contain opacity-70"
        />
      </motion.div>

      {/* Text */}
      <motion.div 
        className="space-y-1"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ 
          opacity: 1, 
          y: 0,
          transition: {
            delay: index * 0.15 + 0.1,
            duration: 0.5,
            ease: "easeOut"
          }
        }}
        viewport={{ once: true }}
      >
        <h3 className="text-xl font-semibold text-[#111] leading-snug">
          {step.title}
        </h3>
        <p className="text-xs font-medium text-gray-600">
          {step.subtitle}
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          {step.description}
        </p>
      </motion.div>
    </motion.div>
  );
};

export function Limiroad() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="bg-white text-black px-6 sm:px-12 lg:px-24 py-24 overflow-hidden">
      {/* Section Heading */}
      <motion.div 
        className="text-center mb-16 space-y-2"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.6, ease: "easeOut" }
        }}
        viewport={{ once: true }}
      >
        <p className="text-sm uppercase tracking-[0.35em] text-gray-500">
          The LIMI Road
        </p>
        <h2 className="text-4xl sm:text-5xl font-semibold">Ahead</h2>
      </motion.div>

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        {/* DESKTOP + TABLET STEPPER */}
        <div className="hidden md:block">
          <div
            className="absolute left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 bg-[#8bc799]"
            aria-hidden
          />

          <div className="space-y-16">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  className="grid grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] gap-8 items-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ 
                    opacity: 1, 
                    y: 0,
                    transition: {
                      delay: index * 0.15,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1]
                    }
                  }}
                  viewport={{ once: true, margin: "0px 0px -50px 0px" }}
                >
                  {/* Image */}
                  <motion.div 
                    className={`${isEven ? "order-1" : "order-3"}`}
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ 
                      opacity: 1, 
                      x: 0,
                      transition: {
                        delay: index * 0.15 + 0.1,
                        duration: 0.6
                      }
                    }}
                    viewport={{ once: true }}
                  >
                    <div className="relative w-full max-w-[220px] mx-auto rounded-[32px] bg-[#a3ddab] aspect-square overflow-hidden shadow-[0_20px_50px_rgba(134,209,155,0.25)]">
                      <Image
                        src={elementGrid}
                        alt="LIMI pattern"
                        fill
                        className="object-contain opacity-60"
                      />
                    </div>
                  </motion.div>

                  {/* Step Number */}
                  <motion.div 
                    className="order-2 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    whileInView={{ 
                      scale: 1,
                      transition: { 
                        delay: index * 0.15 + 0.2,
                        type: "spring",
                        stiffness: 260,
                        damping: 20
                      } 
                    }}
                    viewport={{ once: true }}
                  >
                    <div className="relative z-10 h-8 w-8 rounded-full bg-[#8bc799] text-white flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </div>
                  </motion.div>

                  {/* Text */}
                  <motion.div
                    className={`${isEven ? "order-3" : "order-1"} text-left space-y-2 px-4`}
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ 
                      opacity: 1, 
                      x: 0,
                      transition: {
                        delay: index * 0.15 + 0.1,
                        duration: 0.6
                      }
                    }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-2xl font-semibold text-[#111]">
                      {step.title}
                    </h3>
                    <p className="text-sm font-medium text-gray-600">
                      {step.subtitle}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* MOBILE VIEW */}
        <div className="md:hidden space-y-16">
          {/* Mobile vertical lines */}
          <div
            className="absolute left-6 top-0 bottom-0 w-[2px] bg-[#8bc799]"
            aria-hidden
          />

          {steps.map((step, index) => (
            <AnimatedStep key={step.title} step={step} index={index} isMobile={true} />
          ))}
        </div>
      </div>
    </section>
  );
}