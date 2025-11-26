"use client";

import React, { useState, useEffect, useRef, memo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { FiX, FiChevronRight } from "react-icons/fi";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

const Player = dynamic(
  () =>
    import("@lottiefiles/react-lottie-player").then(
      (mod) => mod.Player || mod.default
    ),
  { ssr: false }
);

// LOTTIE ICONS
import homeAnimation from "../utils/Animates/system-regular-41-home-hover-pinch.json";
import aboutIconAnimation from "../utils/Animates/about icon.json";
import productsAnimation from "../utils/Animates/Boxes Lights.json";
import designToolAnimation from "../utils/Animates/Design.json";
import partnerAnimation from "../utils/Animates/Partner.json";
import contactAnimation from "../utils/Animates/Call Us Now - Green.json";
import aboutImage from "@/assets/images/about.png";
import designImage from "@/assets/images/design.png";


// -----------------------------------------------------
// PREMIUM SMART ICON (visible default + hover playback)
// -----------------------------------------------------
const SmartLottie = ({ src, hover, label }) => {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.stop();
    ref.current?.setSeeker?.(0);
  }, []);

  useEffect(() => {
    hover ? ref.current?.play() : ref.current?.stop();
  }, [hover]);

  // Special case for About Limi - show image by default, lottie on hover
  if (label === "About Limi") {
    return (
      <div className="relative w-7 h-7">
        <img 
          src={aboutImage.src || aboutImage} 
          alt="About" 
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-200 filter grayscale ${hover ? 'opacity-0' : 'opacity-100'}`}
        />
        <div className={`absolute inset-0 transition-opacity duration-200 ${hover ? "opacity-100" : "opacity-0"}`}>
          <Player ref={ref} src={src} autoplay={false} loop={false} keepLastFrame style={{ width: 28, height: 28 }} />
        </div>
      </div>
    );
  }

  // Special case for Design Tool - show image by default, lottie on hover
  if (label === "Design Tool") {
    return (
      <div className="relative w-7 h-7">
        <img 
          src={designImage.src || designImage} 
          alt="Design" 
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-200 filter grayscale ${hover ? 'opacity-0' : 'opacity-100'}`}
        />
        <div className={`absolute inset-0 transition-opacity duration-200 ${hover ? "opacity-100" : "opacity-0"}`}>
          <Player ref={ref} src={src} autoplay={false} loop={false} keepLastFrame style={{ width: 28, height: 28 }} />
        </div>
      </div>
    );
  }

  // Default behavior for other items
  return (
    <div className="relative w-7 h-7">
      <div className={`absolute inset-0 transition-all ${hover ? "opacity-100" : "opacity-40"}`}>
        <Player ref={ref} src={src} autoplay={false} loop={false} keepLastFrame style={{ width: 28, height: 28 }} />
      </div>
    </div>
  );
};


// -----------------------------------------------------
// MENU CONFIG
// -----------------------------------------------------
const MENU = [
  { label: "Home", path: "/limi_version_final", icon: homeAnimation },
  { label: "About Limi", path: "/About-us", icon: aboutIconAnimation },
  { label: "Products", path: "/Products", icon: productsAnimation },
  { label: "Design Tool", path: "/configurator", icon: designToolAnimation },
  { label: "Be a partner", path: "/PartenerShips", icon: partnerAnimation },
  { label: "Contact", path: "/Contact-us", icon: contactAnimation },
];


// -----------------------------------------------------
// DESKTOP CARD (Re-designed: softer shadow + premium spacing)
// -----------------------------------------------------
const DesktopCard = memo(({ title, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.03, y: -3 }}
    transition={{ duration: 0.35, ease: "easeOut" }}
    onClick={onClick}
    className="w-full bg-white rounded-2xl p-6 h-40 flex flex-col justify-between shadow-sm
               hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] transition-all cursor-pointer"
  >
    <div />
    <div className="flex justify-between items-center">
      <span className="text-lg font-medium">{title}</span>
      <span className="text-2xl">→</span>
    </div>
  </motion.button>
));
DesktopCard.displayName = "DesktopCard";


// -----------------------------------------------------
// 🔥 MAIN SIDEBAR — FULL PREMIUM REBUILD
// -----------------------------------------------------
export default function LimiSidebarExact({ onClose }) {
  const router = useRouter();
  const pathname = usePathname();

  const [active, setActive] = useState(null);
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setActive(MENU.findIndex(i => i.path === pathname));
    setOpen(true);
  }, [pathname]);

  const leave = () => {
    setOpen(false);
    setTimeout(onClose, 350);
  };

  const navigate = i => {
    leave();
    router.push(MENU[i].path);
  };


  return (
    <AnimatePresence mode="wait">
      {open && (
        <>
          {/* dimmed glass backdrop */}
          <motion.div
            onClick={leave}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* PANEL CONTAINER */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0, transition: { type: "spring", stiffness: 220, damping: 28 }}}
            exit={{ x: "-100%" }}
            className="fixed inset-0 flex w-full md:w-[45vw] bg-white shadow-[0_0_30px_rgba(0,0,0,0.1)] overflow-hidden z-50"
          >

            {/* LEFT NAV */}
            <div className="w-full p-6 border-r border-gray-200 overflow-y-auto">
              <button onClick={leave} className="mb-8 hover:opacity-70 transition">
                <FiX className="text-3xl" />
              </button>

              <nav className="space-y-1">
                {MENU.map((item, i) => {
                  const activeRow = i === active;
                  const hoverRow = i === hover;

                  return (
                    <motion.div
                      key={item.label}
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      onClick={() => navigate(i)}
                      whileHover={{ x: 8 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg cursor-pointer select-none
                                 transition-all duration-200 group
                                 ${activeRow 
                                    ? "bg-gray-200 font-semibold shadow-sm" 
                                    : "hover:bg-gray-100"
                                 }`}
                    >
                      <div className="flex items-center gap-3">
                        <SmartLottie src={item.icon} hover={hoverRow} label={item.label} />
                        <span className="text-[15px]">{item.label}</span>
                      </div>

                      <motion.div animate={{ x: hoverRow ? 6 : 0 }} transition={{ duration: 0.3 }}>
                        <FiChevronRight />
                      </motion.div>
                    </motion.div>
                  );
                })}
              </nav>
            </div>


            {/* RIGHT FLOATING VISUALS (desktop only) */}
            <div className="hidden md:flex flex-col gap-6 w-full bg-[#E6E8ED] p-8 overflow-y-auto">
              <DesktopCard title="Our Story" onClick={() => navigate(0)} />
              <DesktopCard title="Our Philosophy" onClick={() => navigate(1)} />
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
