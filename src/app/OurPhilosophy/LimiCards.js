"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function LIMICards({ onNavigate }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.25 });

    const data = [
        { letter: "L", short: "Learn .", title: "Learn the space",
          desc: "Every LIMI Hub continuously studies light, sound, temperature and movement patterns—adapting to its occupants naturally through learned behavior." },
        { letter: "I", short: "Interpret .", title: "Interpret the context",
          desc: "LIMI doesn’t just detect — it understands intent. Sensor data becomes awareness, enabling intuitive, seamless interactions." },
        { letter: "M", short: "Modulate .", title: "Modulate intelligently",
          desc: "Lighting, sound and climate are shaped dynamically. LIMI adjusts atmospheres precisely for comfort, focus or activity." },
        { letter: "I", short: "Integrate .", title: "Integrate seamlessly",
          desc: "Invisible yet present — LIMI integrates into architecture without intrusion, blending into spatial design effortlessly." }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.25, delayChildren: 0.2 }
        }
    };

    const cardDrop = {
        hidden: { opacity: 0, y: -80 },
        show: {
            opacity: 1, y: 0,
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section ref={ref} className="w-full bg-white pt-20 pb-24 font-[poppins]">
            <div className="max-w-[1400px] mx-auto px-6">

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate={inView ? "show" : "hidden"}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
                >
                    {data.map((item, i) => (
                        <motion.div variants={cardDrop} key={i}>
                            <HoverCard {...item} />
                        </motion.div>
                    ))}
                </motion.div>

                {/* BUTTONS WITH INTERACTIVE HOVER */}
                <div className="w-full bg-white mt-8 pt-4">
                    <div className="flex flex-col sm:flex-row items-center justify-between max-w-[1400px] mx-auto px-6">

                        {/* LEFT BUTTON */}
                        <button
                            onClick={() => onNavigate("values")}
                            className="text-[15px] text-black underline underline-offset-4 opacity-80 
                            hover:opacity-100 transition-transform duration-300 
                            hover:scale-[1.08] hover:underline-offset-8"
                        >
                            ‹ Back to Our Philosophy
                        </button>

                        {/* RIGHT BUTTON */}
                        <button
                            onClick={() => onNavigate("story")}
                            className="text-[15px] text-black underline underline-offset-4 opacity-80 
                            hover:opacity-100 transition-transform duration-300
                            hover:scale-[1.08] hover:underline-offset-8"
                        >
                            Our Story ›
                        </button>

                    </div>
                </div>

            </div>
        </section>
    );
}


/* -------------------  CARD COMPONENT WITH GLOW ------------------- */

function HoverCard({ letter, short, title, desc }) {
    const [hover, setHover] = useState(false);

    return (
        <div
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className={`
                bg-[#101010] h-[430px] rounded-sm flex items-center justify-center text-white cursor-pointer
                transition-all duration-500 
                ${hover ? "shadow-[0_0_25px_#9ED9A7,0_0_45px_#9ED9A7]" : "shadow-none"} 
                ${hover ? "scale-[1.04]" : "scale-100"}
            `}
        >

            {!hover && (
                <div className="flex flex-col items-center gap-6">
                    <h1 className="text-[96px] font-light leading-none">{letter}</h1>
                    <p className="text-[20px] text-[#9ED9A7]">{short}</p>
                </div>
            )}

            {hover && (
                <div className="px-6 text-center">
                    <h2 className="text-[17px] font-semibold mb-3">{title}</h2>
                    <div className="w-[45px] h-[1.5px] bg-white mx-auto mb-4 opacity-70" />
                    <p className="text-[13px] opacity-85 leading-relaxed max-w-[230px] mx-auto">{desc}</p>
                </div>
            )}
        </div>
    );
}
