"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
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

  const teamMembers = [
    { id: 1, image: member1, role: "FOUNDER & CEO", name: "UMER ASIF" },
    { id: 2, image: member2, role: "CO-FOUNDER & CTO", name: "SHAHRUKH AHMED" },
    { id: 3, image: member3, role: "CO-FOUNDER & H&EI", name: "KAREN LAW" },
  ];

  const searchParams = useSearchParams();
  const sectionRef = useRef(null);
  const hasScrolled = useRef(false);

  useEffect(() => {
    const scrollToSection =
      searchParams.get("scrollTo") === "team" && !hasScrolled.current;

    if (scrollToSection && sectionRef.current) {
      hasScrolled.current = true;

      sectionRef.current.classList.add("scroll-highlight");

      const element = sectionRef.current;
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({ top: offsetPosition, behavior: "smooth" });

      const timer = setTimeout(() => {
        if (sectionRef.current) {
          sectionRef.current.classList.remove("scroll-highlight");
        }
        window.history.replaceState({}, "", window.location.pathname);
      }, 2000);

      return () => {
        clearTimeout(timer);
        if (sectionRef.current) {
          sectionRef.current.classList.remove("scroll-highlight");
        }
      };
    }
  }, [searchParams]);

  return (
    <section
      id="meet-our-team"
      ref={sectionRef}
      className="relative w-full bg-black py-12 md:py-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* --- Background Radial Glow (MATCHES YOUR SCREENSHOT) --- */}
      <div className="absolute inset-0 bg-black" />

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="
            absolute bottom-0 left-1/2 -translate-x-1/2
            w-[600px] h-[400px]
            bg-[radial-gradient(circle,rgba(0,255,153,0.25)_0%,rgba(0,0,0,0)_70%)]
            opacity-40 blur-3xl
          "
        />
        {/* Bottom glow with #98CCA5 color - more visible */}
        <div
          className="
            absolute bottom-0 left-0
            w-[800px] h-[600px]
            bg-[radial-gradient(ellipse_at_bottom_left,#98CCA5_0%,rgba(0,0,0,0)_40%)]
            opacity-70 blur-3xl
          "
        />
      </div>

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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
            Meet Our Team
          </h2>

          <motion.p
            className="text-white/60 mt-3 sm:mt-4 max-w-xl mx-auto text-xs sm:text-sm md:text-base"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Lorem ipsum dolor sit amet consectetur. Vel et consectetur turpis
            nec integer pellentesque nisl arcu. Laoreet urna ridiculus nullam
            massa.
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
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              {/* Role badge */}
              <motion.div
                className="inline-block bg-white/10 border border-white/20 text-white text-[10px] px-3 py-1 rounded-full mb-2 sm:mb-3 uppercase tracking-wide"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index + 0.3 }}
              >
                {member.role}
              </motion.div>

              {/* Image Card */}
              <motion.div
                className="w-[240px] sm:w-[260px] h-[280px] sm:h-[300px] rounded-xl overflow-hidden relative flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.1 * index + 0.4,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 260px"
                  className="object-fill object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>

              {/* Member Name */}
              <motion.h3
                className="text-white mt-3 sm:mt-4 text-xs sm:text-sm font-semibold tracking-wide"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.1 * index + 0.5,
                  duration: 0.5,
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
