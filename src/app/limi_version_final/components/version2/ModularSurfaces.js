import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const surfaces = [
  { name: 'Ceiling', image: '/light-images/light-ceiling.webp' },
  { name: 'Floor', image: '/light-images/light-floor.webp' },
  { name: 'Wall', image: '/light-images/light-wall.webp' },
  { name: 'Table', image: '/light-images/light-table.webp' },
];

// Order: bottom-left, bottom-right, top-left, top-right
const dropOrder = [2, 3, 0, 1];

const ModularSurfaces = () => {
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start((i) => ({
        y: 0,
        opacity: 1,
        transition: {
          duration: 0.55,
          ease: 'easeOut',
          delay: dropOrder.indexOf(i) * 0.12,
        },
      }));
    }
  }, [inView, controls]);

  return (
    <section className="w-full min-h-screen bg-white py-16 md:py-24 flex items-center justify-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-8">

          {/* Left Side - Animated Cards */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              {surfaces.map((surface, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial={{ y: -80, opacity: 0 }}
                  animate={controls}
                  className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-100 shadow-sm"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={surface.image}
                      alt={`${surface.name} surface`}
                      fill
                      loading="eager"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20" />
                  </div>

                  {/* bottom-to-top text animation */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                    className="relative z-10 flex h-full items-end p-4"
                  >
                    <h3 className="text-xl font-bold text-white drop-shadow-lg">{surface.name}</h3>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side - Text Content */}
          <motion.div 
            className="flex w-full flex-col justify-center lg:w-1/2"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="max-w-lg">
              <div className="relative pb-8 mb-4">
                <p className=" text-3xl font-medium leading-tight tracking-tight text-black md:text-4xl lg:text-5xl">
                  Every Surface. Your Canvas.
                </p>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-200"></div>
              </div>
              <p className="mb-8 text-lg font-medium  text-gray-600 md:text-2xl">
                Ceiling, wall, floor, or table — the same modular system powers them all. One universal platform, infinite configurations, entirely your design.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ModularSurfaces;
