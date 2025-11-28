"use client";

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function LIMICards({ onNavigate }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });
    const pathname = usePathname();

    // Check if we're on /OurPhilosophy route
    const isOurPhilosophyRoute = pathname === '/OurPhilosophy';

    const container = {
        hidden: { opacity: 1 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const item = {
        hidden: {
            y: -80,
            opacity: 0,
        },
        show: (i) => ({
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
                mass: 0.8,
                delay: i * 0.15,
            },
        }),
        hover: {
            y: -6,
            transition: {
                type: "tween",
                ease: [0.25, 0.1, 0.25, 1],
                duration: 0.28
            }
        }
    };


    // Long descriptions to replace content on hover
    const fullText = [
        {
            title: "Learn the space",
            desc:
                "Every LIMI Hub continuously studies the light, sound, temperature and movement of its environment. It adapts seamlessly to the occupants rhythm by learning spatial patterns."
        },
        {
            title: "Interpret the context",
            desc:
                "The system doesn't just detect — it interprets. LIMI transforms raw sensor data into awareness, recognizing occupant intent and mood for natural-feeling, intuitive responses."
        },
        {
            title: "Modulate intelligently",
            desc:
                "From light tone to sound and temperature, LIMI modulates each environmental element with precision, shaping comfortable or focus-oriented atmospheres based on activity."
        },
        {
            title: "Integrate seamlessly",
            desc:
                "LIMI blends into architecture effortlessly. It becomes part of the space — bringing intelligence without intrusion and merging naturally into walls and ceilings."
        }
    ];

    const items = [
        { letter: "L", label: "Learn" },
        { letter: "I", label: "Interpret" },
        { letter: "M", label: "Modulate" },
        { letter: "I", label: "Integrate" },
    ];

    // Puzzle button animations
    const buttonLeft = {
        hidden: { x: -120, opacity: 0 },
        show: {
            x: 0, opacity: 1,
            transition: { duration: 0.5, ease: "easeOut", delay: 0.4 }
        }
    };

    const buttonRight = {
        hidden: { x: 120, opacity: 0 },
        show: {
            x: 0, opacity: 1,
            transition: { duration: 0.5, ease: "easeOut", delay: 0.55 }
        }
    };

    return (
        <section ref={ref} className={`w-full pt-20 md:pt-32 pb-4 overflow-hidden ${isOurPhilosophyRoute ? 'bg-white' : 'bg-black'}`}>
            <motion.div
                className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 px-2 md:px-4"
                variants={container}
                initial="hidden"
                animate={isInView ? "show" : "hidden"}
            >
                {items.map((itemData, idx) => (
                    <HoverCard
                        key={idx}
                        idx={idx}
                        itemData={itemData}
                        anim={item}
                        inView={isInView}
                        full={fullText[idx]}
                        isOurPhilosophyRoute={isOurPhilosophyRoute}
                    />
                ))}
            </motion.div>

            {/* Navigation buttons — aligned to grid width */}
            <div className="max-w-6xl mx-auto flex justify-between items-center px-2 md:px-4 pb-10 pt-8">

                {/* Left Button — Back to Philosophy */}
                <motion.button
                    variants={buttonLeft}
                    initial="hidden"
                    animate={isInView ? "show" : "hidden"}
                    onClick={() => onNavigate?.("values")}
                    className="text-[16px] text-black font-poppins underline underline-offset-[6px] hover:opacity-70 transition cursor-pointer"
                >
                    ‹ Back to Our Philosophy
                </motion.button>

                {/* Right Button — Our Story */}
                <motion.button
                    variants={buttonRight}
                    initial="hidden"
                    animate={isInView ? "show" : "hidden"}
                    onClick={() => onNavigate("story")}
                    className="text-[16px] text-black font-poppins underline underline-offset-[6px] hover:opacity-70 transition cursor-pointer"
                >
                    Our Story ›
                </motion.button>

            </div>




        </section>
    );
}


// -----------------------------
//     INDIVIDUAL CARD
// -----------------------------

function HoverCard({ idx, itemData, anim, full, inView, isOurPhilosophyRoute }) {
    const [hovered, setHovered] = useState(false);
    const [flipped, setFlipped] = useState(false);

    const handleClick = () => {
        // Only flip on mobile/smaller screens
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            setFlipped(!flipped);
        }
    };

    const isMobileView = typeof window !== 'undefined' && window.innerWidth < 768;

    return (
        <motion.div
            custom={idx}
            variants={anim}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            whileHover="hover"
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            className={`
        h-72 sm:h-80 
        rounded-xl 
        ${isOurPhilosophyRoute ? 'bg-gradient-to-b from-[#1A1A1A] to-black text-white' : 'bg-gradient-to-b from-[#1A1A1A] to-black text-white'}
        border ${isOurPhilosophyRoute ? 'border-black/20' : 'border-white/10'} 
        flex flex-col items-center justify-center
        text-white relative overflow-hidden
        cursor-pointer
        group
        shadow-[0_8px_30px_rgba(0,0,0,0.3)]
        hover:shadow-[0_0_25px_5px_rgba(152,204,165,0.6)]
        transition-all duration-300 ease-in-out
        transform-gpu
        preserve-3d
        hover:${isOurPhilosophyRoute ? 'border-black/40' : 'border-white/20'}
      `}
            onClick={handleClick}
            style={{
                transformStyle: 'preserve-3d',
                transform: isMobileView ? (flipped ? 'rotateY(180deg)' : 'rotateY(0deg)') : 'rotateY(0deg)',
                transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease-in-out, border-color 0.3s ease-in-out'
            }}
        >



            <motion.div
                className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/80 to-transparent"
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            />

            {/* FRONT SIDE - LETTER + label */}
            <div
                className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center z-20"
                style={{
                    opacity: isMobileView ? (flipped ? 0 : 1) : hovered ? 0 : 1,
                    pointerEvents: isMobileView ? (flipped ? "none" : "auto") : hovered ? "none" : "auto",
                    transition: "opacity 0.4s ease-in-out"
                }}
            >

                <motion.div
                    animate={{
                        scale: isMobileView ? (flipped ? 0.9 : 1) : (hovered ? 0.9 : 1),
                        opacity: 1
                    }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center"
                >
                    <h2 className="text-3xl font-semibold tracking-widest">
                        {itemData.letter}
                    </h2>
                    <p className="mt-2 text-xs tracking-wide text-[#98CCA5] ">
                        {itemData.label}
                    </p>
                </motion.div>
            </div>

            {/* BACK SIDE - DESCRIPTION */}
            <div
                className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center z-10"
                style={{
                    opacity: isMobileView ? (flipped ? 1 : 0) : hovered ? 1 : 0,
                    pointerEvents: isMobileView ? (flipped ? "auto" : "none") : hovered ? "auto" : "none",
                    transition: "opacity 0.4s ease-in-out"
                }}
            >

                <motion.div
                    className="px-5 sm:px-6"
                    animate={{
                        opacity: 1,
                        scale: isMobileView ? (flipped ? 1 : 0.9) : (hovered ? 1 : 0.9)
                    }}
                    transition={{ duration: 0.25 }}
                >
                    <h3 className="text-xs sm:text-sm font-semibold mb-2 sm:mb-3 text-center text-[#98CCA5]">{full.title}</h3>
                    <p className="text-[10px] sm:text-[11px] text-white/70 leading-relaxed text-center max-w-[200px] sm:max-w-none mx-auto">
                        {full.desc}
                    </p>
                </motion.div>
            </div>

        </motion.div>
    );
}
