

"use client";

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from "next/image";
import member1 from "@/assets/images/founder1.png";
import member2 from "@/assets/images/founder2.png";
import member3 from "@/assets/images/founder3.png";

export default function MeetOurTeam() {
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

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const teamMembers = [
    {
      id: 1,
      image: member1,
      role: 'Founder & CEO',
      name: 'UMER ASIF'
    },
    {
      id: 2,
      image: member2,
      role: 'Co-Founder & CTO',
      name: 'SHAHRUKH AHMED'
    },
    {
      id: 3,
      image: member3,
      role: 'Co-Founder & H&EI',
      name: 'KAREN LAW'
    }
  ];

  const searchParams = useSearchParams();
  const sectionRef = useRef(null);
  const hasScrolled = useRef(false);

  useEffect(() => {
    const scrollToSection = searchParams.get('scrollTo') === 'team' && !hasScrolled.current;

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
      }, 2000);

      return () => {
        clearTimeout(timer);
        if (sectionRef.current) {
          sectionRef.current.classList.remove('scroll-highlight');
        }
      };
    }
  }, [searchParams]);

  return (
    <section
      id="meet-our-team"
      ref={sectionRef}
      className="w-full bg-[#000000] py-12 md:py-20 px-4 sm:px-6 relative overflow-hidden transition-all duration-1000 ease-in-out"
    >
      {/* Background subtle gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-black via-black to-[#063b1c] opacity-60"
        initial={{ opacity: 0.6 }} // instantly visible
        animate={{ opacity: 0.6 }}
        transition={{ duration: 0 }} // no animation—no flash
      />


      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white px-4">
            Meet Our Team
          </h2>

          <motion.p
            className="text-white/60 mt-3 sm:mt-4 max-w-xl mx-auto text-xs sm:text-sm md:text-base px-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Lorem ipsum dolor sit amet consectetur. Vel et consectetur turpis nec
            integer pellentesque nisl arcu. Laoreet urna ridiculus nullam massa.
          </motion.p>
        </motion.div>

        {/* Team Cards */}
        <motion.div
          className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 place-items-center"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              className="text-center group"
              variants={item}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div
                className="inline-block bg-white/10 border border-white/20 text-white text-[9px] xs:text-[10px] px-3 py-1 rounded-full mb-2 sm:mb-3 uppercase tracking-wide"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index + 0.3 }}
              >
                {member.role}
              </motion.div>

              <motion.div
                className="w-[240px] sm:w-[260px] h-[280px] sm:h-[300px] rounded-xl overflow-hidden bg-[#D9D9D9] relative"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.1 * index + 0.4,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>

              <motion.h3
                className="text-white mt-3 sm:mt-4 text-xs sm:text-sm font-semibold tracking-wide"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.1 * index + 0.5,
                  duration: 0.5
                }}
              >
                {member.name}
              </motion.h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
