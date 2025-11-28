"use client";

import React, { useState, useEffect, useRef, memo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { FiX, FiChevronRight, FiChevronDown, FiSearch } from "react-icons/fi";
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
import inspirationAnimation from "../utils/Animates/AnimationMorphing.json";
import professionalServicesAnimation from "../utils/Animates/Service Icon.json";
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
      <div className={`absolute inset-0 transition-all ${hover ? "opacity-100" : "opacity-80"}`}>
        <Player ref={ref} src={src} autoplay={false} loop={false} keepLastFrame style={{ width: 28, height: 28 }} />
      </div>
    </div>
  );
};


// -----------------------------------------------------
// MENU CONFIG
// -----------------------------------------------------
const MENU = [
  // { label: "Home", path: "/limi_version_final", icon: homeAnimation },
  { label: "About Limi", path: "/About-us", icon: aboutIconAnimation },
  { label: "Products", path: "/Products", icon: productsAnimation },
  { label: "Inspiration", path: "/Inspiration", icon: inspirationAnimation },
  { label: "Design Tool", path: "/configurator", icon: designToolAnimation },
  { label: "Configure", path: "/Configure", icon: designToolAnimation, hasSubContent: true },
  { label: "Professional Services", path: "/Professional-Services", icon: professionalServicesAnimation },
  { label: "Be a partner", path: "/PartenerShips", icon: partnerAnimation },
  { label: "Contact", path: "/Contact-us", icon: contactAnimation },
  { label: "Nearest Showroom", path: "/Nearest-Showroom", icon: null, hasSubContent: true },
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
      <span className="text-lg font-medium text-black font-amenti">{title}</span>
      <span className="text-2xl text-gray-700">→</span>
    </div>
  </motion.button>
));
DesktopCard.displayName = "DesktopCard";


// -----------------------------------------------------
// DESIGN TOOL CONTENT COMPONENT
// -----------------------------------------------------
const DesignToolContent = ({ onLearnMore }) => {
  return (
    <div className="w-full p-8 pt-6 flex justify-start pl-20">
      <div className="space-y-6 w-full" style={{ marginTop: "50px" }}>
        <h3 className="text-xl font-semibold text-gray-800 pb-2 mb-4 border-b border-gray-300 font-amenti">
          Design Tool
        </h3>
        <div className="space-y-4">
          <p className="text-base text-gray-600 font-poppins">
            Create your perfect space with our interactive design tool.
          </p>
          <button
            onClick={onLearnMore}
            className="mt-6 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

// -----------------------------------------------------
// CONTACT CONTENT COMPONENT
// -----------------------------------------------------
const ContactContent = ({ onLearnMore }) => {
  return (
    <div className="w-full p-8 pt-6 flex justify-start pl-20">
      <div className="space-y-6 w-full" style={{ marginTop: "50px" }}>
        <h3 className="text-xl font-semibold text-gray-800 pb-2 mb-4 border-b border-gray-300 font-amenti">
          Contact
        </h3>
        <div className="space-y-4">
          <p className="text-base text-gray-600 font-poppins">
            Get in touch with us for any inquiries or support.
          </p>
          <button
            onClick={onLearnMore}
            className="mt-6 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

// -----------------------------------------------------
// PARTNER CONTENT COMPONENT
// -----------------------------------------------------
const PartnerContent = () => {
  return (
    <div className="w-full p-8 pt-6 flex justify-start pl-20">
      <div className="space-y-6 w-full" style={{ marginTop: "50px" }}>
        <h3 className="text-xl font-semibold text-gray-800 pb-2 mb-4 border-b border-gray-300 font-amenti">
          Be a partner
        </h3>
        <div className="space-y-4">
          <p className="text-base text-gray-600 font-poppins">
            Join our network of partners and grow your business with us.
          </p>
          <button className="mt-6 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

// -----------------------------------------------------
// ABOUT CONTENT COMPONENT
// -----------------------------------------------------
const AboutContent = () => {
  return (
    <div className="w-full p-8">
      <DesktopCard title="Our Story" onClick={() => { }} />
      <div className="mb-6"></div>
      <DesktopCard title="Our Philosophy" onClick={() => { }} />
    </div>
  );
};

// -----------------------------------------------------
// PROFESSIONAL SERVICES COMPONENT
// -----------------------------------------------------
const ProfessionalServicesContent = () => {
  return (
    <div className="w-full p-8 pt-6 flex justify-start pl-20">
      <div className="space-y-6 w-full" style={{ marginTop: "50px" }}>
        <h3 className="text-xl font-semibold text-gray-800 pb-2 mb-4 border-b border-gray-300 font-amenti">
          Professional Services
        </h3>
        <div className="space-y-4">
          <p className="text-base text-gray-600 font-poppins">
            Explore our professional services to bring your vision to life.
          </p>
          <button className="mt-6 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

// -----------------------------------------------------
// INSPIRATION COMPONENT
// -----------------------------------------------------
const InspirationContent = () => {
  return (
    <div className="w-full p-8 pt-6 flex justify-start pl-20">
      <div className="space-y-6 w-full" style={{ marginTop: "50px" }}>
        <h3 className="text-xl font-semibold text-gray-800 pb-2 mb-4 border-b border-gray-300 font-amenti">
          Inspiration
        </h3>
        <div className="space-y-4">
          <p className="text-base text-gray-600 font-poppins">
            Get inspired by our latest designs and trends in home decor.
          </p>
          <button className="mt-6 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

// -----------------------------------------------------
// NEAREST SHOWROOM COMPONENT
// -----------------------------------------------------

const NearestShowroomContent = () => {
  return (
    <section className="w-full flex justify-center py-10 font-poppins">
      <div className="w-[300px] sm:w-[300px] bg-white rounded-[30px] border border-gray-200 shadow-sm px-6 py-8">

        {/* Heading */}
        <h2 className="text-[22px] font-amenti font-semibold text-black mb-3 text-left">
          Limi near you
        </h2>
        <p className="text-[13px] leading-[1.4] text-black text-left mb-5 font-poppins">
          Experience our ambient intelligent system in one of our
          design showroom or partner stores in your city.
        </p>

        {/* Search Input */}
        <div className="relative mb-3">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <FiSearch size={16} />
          </span>
          <input
            type="text"
            placeholder="Location, ZIP, or country"
            className="w-full border border-gray-300 rounded-md h-[38px] pl-9 text-[13px] font-poppins outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>

        {/* Use My Location */}
        <button className="px-4 py-[6px] text-[12px] font-poppins rounded-full border border-gray-300 bg-gray-100 hover:bg-gray-200 transition mb-6">
          Use My Location
        </button>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gray-300 my-6"></div>

        {/* Centered Section */}
        <div className="text-center">

          {/* Current Showrooms */}
          <h4 className="text-[13px] font-amenti font-semibold text-black mb-4">
            Our Current Showrooms
          </h4>
          <p className="text-[14px] text-gray-700 mb-3 font-poppins">Glasgow | United Kingdom</p>
          <p className="text-[14px] text-gray-700 mb-6 font-poppins">Zhongshan | China</p>

          {/* Launching */}
          <h4 className="text-[13px] font-amenti font-semibold text-black mb-4">
            Our Launching Showrooms
          </h4>
          <p className="text-[14px] text-gray-700 mb-3 font-poppins">Dubai | United Arab Emirates</p>
          <p className="text-[14px] text-gray-700 font-poppins">Copenhagen | Denmark</p>

        </div>
      </div>
    </section>
  );
};
// -----------------------------------------------------
// CONFIGURATOR CONTENT COMPONENT
// -----------------------------------------------------
const textHover = {
  rest: { x: 0, opacity: 1 },
  hover: { x: 6, opacity: 1, transition: { type: "spring", stiffness: 200, damping: 18 } }
};

const arrowHover = {
  rest: { x: 0, opacity: 0.7 },
  hover: { x: 12, opacity: 1, transition: { type: "spring", stiffness: 200, damping: 18 } }
};

const fadeUp = {
  hidden: { y: 20, opacity: 0 },
  show:   { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

const ConfigureContent = () => {
  return (
    <section className="w-full flex flex-col items-center py-10 font-poppins">

      {/* VIDEO BLOCK */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="w-[300px] sm:w-[320px] px-6 py-8 mb-8"
      >
        <video
          className="w-full h-auto object-cover rounded-lg shadow-sm"
          autoPlay loop muted playsInline
          style={{ maxHeight: "min(42vh, 320px)" }}
        >
          <source src="/02_Compressed.mp4" type="video/mp4" />
        </video>
      </motion.div>


      {/* TEXT SECTIONS */}
      <div className="w-[300px] sm:w-[320px] px-6">

        {/* Experience Now */}
        <motion.div
          initial="rest"
          whileHover="hover"
          animate="rest"
          className="pb-4 border-b border-gray-300 mb-4 cursor-pointer"
        >
          <motion.div className="flex items-center justify-between mb-1">
            <motion.h4 variants={textHover} className="text-[18px] font-amenti text-black">
              Experience Now
            </motion.h4>
            <motion.span variants={arrowHover} className="text-[18px] font-semibold text-black">
              &gt;
            </motion.span>
          </motion.div>
          <p className="text-[12px] text-black leading-[1.45]">
            Try our unique 3D Configurator to help design your own Limi system
            to match your interior space and need.
          </p>
        </motion.div>

        {/* Join Now */}
        <motion.div
          initial="rest"
          whileHover="hover"
          animate="rest"
          className="pb-4 border-b border-gray-300 mb-4 cursor-pointer"
        >
          <motion.div className="flex items-center justify-between mb-1">
            <motion.h4 variants={textHover} className="text-[18px] font-amenti text-black">
              Join Now
            </motion.h4>
            <motion.span variants={arrowHover} className="text-[18px] font-semibold text-black">
              &gt;
            </motion.span>
          </motion.div>
          <p className="text-[12px] text-black leading-[1.45]">
            Limi Design Community is a platform where you can share your DIY
            Limi system and connect with other brilliant Limi designers.
          </p>
        </motion.div>

      </div>
    </section>
  );
};
// -----------------------------------------------------
// CONFIGURE COMPONENT  (NEW)
// -----------------------------------------------------

// -----------------------------------------------------
// PRODUCT MODULES COMPONENT
// -----------------------------------------------------
const ProductModules = () => {
  const modules = [
    {
      title: "Modules",
      items: [],
      type: "header"
    },
    {
      title: "Base Module",
      items: ["Ceiling", "Wall", "Floor", "Table"],
      type: "module"
    },
    {
      title: "Light Module",
      items: [],
      type: "module"
    },
    {
      title: "Sense Module",
      items: [],
      type: "module"
    },
    {
      title: "Limi Subscription",
      items: [],
      type: "module"
    }
  ];

  return (
    <div className="w-full p-8 pt-6 flex justify-start pl-20">
      <div className="space-y-6 w-full" style={{ marginTop: "50px" }}>
        {modules.map((module, index) => (
          <div key={index}>
            {module.type === "header" ? (
              <h3 className="text-xl font-semibold text-gray-800 pb-2 mb-4 border-b border-gray-300 font-amenti">
                {module.title}
              </h3>
            ) : (
              <h4 className="text-lg font-medium text-gray-800 mb-3 font-amenti">
                {module.title}
              </h4>
            )}

            {module.items.length > 0 && (
              <div className="space-y-2 pl-4">
                {module.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="text-base text-gray-600 font-poppins">
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// -----------------------------------------------------
// 🔥 MAIN SIDEBAR — FULL PREMIUM REBUILD


// -----------------------------------------------------
export default function LimiSidebarExact({ onClose }) {
  const router = useRouter();
  const pathname = usePathname();

  const [active, setActive] = useState(null);
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [showInspiration, setShowInspiration] = useState(false);
  const [showProfessionalServices, setShowProfessionalServices] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showPartner, setShowPartner] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showDesignTool, setShowDesignTool] = useState(false);
  const [showNearestShowroom, setShowNearestShowroom] = useState(false);
  const [showConfigure, setShowConfigure] = useState(false);
  const [showMobileContent, setShowMobileContent] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setActive(MENU.findIndex(i => i.path === pathname));
    setOpen(true);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, [pathname]);

  const leave = () => {
    setOpen(false);
    setTimeout(onClose, 350);
  };

  const navigate = i => {
    const item = MENU[i];

    if (item.label === "Products") {
      setShowProducts(true);
      setShowInspiration(false);
      setShowProfessionalServices(false);
      setShowAbout(false);
      setShowPartner(false);
      setShowContact(false);
      setShowDesignTool(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else if (item.label === "Inspiration") {
      setShowInspiration(true);
      setShowProducts(false);
      setShowProfessionalServices(false);
      setShowAbout(false);
      setShowPartner(false);
      setShowContact(false);
      setShowDesignTool(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else if (item.label === "Professional Services") {
      setShowProfessionalServices(true);
      setShowProducts(false);
      setShowInspiration(false);
      setShowAbout(false);
      setShowPartner(false);
      setShowContact(false);
      setShowDesignTool(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else if (item.label === "About Limi") {
      setShowAbout(true);
      setShowProducts(false);
      setShowInspiration(false);
      setShowProfessionalServices(false);
      setShowPartner(false);
      setShowContact(false);
      setShowDesignTool(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else if (item.label === "Be a partner") {
      setShowPartner(true);
      setShowProducts(false);
      setShowInspiration(false);
      setShowProfessionalServices(false);
      setShowAbout(false);
      setShowContact(false);
      setShowDesignTool(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else if (item.label === "Contact") {
      setShowContact(true);
      setShowProducts(false);
      setShowInspiration(false);
      setShowProfessionalServices(false);
      setShowAbout(false);
      setShowPartner(false);
      setShowDesignTool(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else if (item.label === "Design Tool") {
      setShowDesignTool(true);
      setShowProducts(false);
      setShowInspiration(false);
      setShowProfessionalServices(false);
      setShowAbout(false);
      setShowPartner(false);
      setShowContact(false);
      setShowNearestShowroom(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else if (item.label === "Nearest Showroom") {
      setShowNearestShowroom(true);
      setShowProducts(false);
      setShowInspiration(false);
      setShowProfessionalServices(false);
      setShowAbout(false);
      setShowPartner(false);
      setShowContact(false);
      setShowDesignTool(false);
      setShowConfigure(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else if (item.label === "Configure") {
      setShowConfigure(true);
      setShowProducts(false);
      setShowInspiration(false);
      setShowProfessionalServices(false);
      setShowAbout(false);
      setShowPartner(false);
      setShowContact(false);
      setShowDesignTool(false);
      setShowNearestShowroom(false);
      setActive(i);
      if (isMobile) setShowMobileContent(true);
    } else {
      leave();
      router.push(item.path);
    }
  };

  const handleChevronClick = (e, item) => {
    if (isMobile && ((item.label === "Products" && showProducts) || (item.label === "Inspiration" && showInspiration) || (item.label === "Professional Services" && showProfessionalServices) || (item.label === "About Limi" && showAbout) || (item.label === "Be a partner" && showPartner) || (item.label === "Contact" && showContact) || (item.label === "Design Tool" && showDesignTool) || (item.label === "Nearest Showroom" && showNearestShowroom) || (item.label === "Configure" && showConfigure))) {
      e.stopPropagation();
      setShowMobileContent(false);
    }
  };

  const handleContactLearnMore = () => {
    leave();
    router.push("/Contact-us");
  };

  const handleDesignToolLearnMore = () => {
    leave();
    router.push("/configurator");
  };

  const handleConfiguratorLearnMore = () => {
    leave();
    router.push("/configurator");
  };


  return (
    <AnimatePresence>
      {open && (
        <>
          {/* dimmed glass backdrop */}
          <motion.div
            onClick={leave}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* PANEL CONTAINER */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0, transition: { type: "spring", stiffness: 180, damping: 22, mass: 1 } }}
            exit={{ x: "-100%", transition: { duration: 0.25, ease: "easeInOut" } }}
            className={`fixed inset-0 flex w-full md:w-[50vw] ${isMobile && showMobileContent ? 'bg-[#E6E8ED]' : 'bg-white shadow-[0_0_30px_rgba(0,0,0,0.1)]'} overflow-hidden z-50`}
          >
            {/* Mobile Content View */}
            {isMobile && showMobileContent ? (
              <div className="w-full p-6">
                <div className="flex items-center justify-between mb-6">
                  <button
                    onClick={() => setShowMobileContent(false)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition"
                  >
                    <FiChevronDown className="text-2xl text-gray-700 rotate-90" />
                  </button>
                  <span className="text-lg font-semibold text-gray-800 font-amenti">
                    {showProducts ? "Products" : showInspiration ? "Inspiration" : showProfessionalServices ? "Professional Services" : showAbout ? "About Limi" : showPartner ? "Be a partner" : showContact ? "Contact" : showDesignTool ? "Design Tool" : showConfigure ? "Configure" : ""}
                  </span>
                  <button onClick={leave} className="p-2 hover:bg-gray-200 rounded-lg transition">
                    <FiX className="text-2xl text-black" />
                  </button>
                </div>

                <div className="mt-8">
                  {showProducts && <ProductModules />}
                  {showInspiration && <InspirationContent />}
                  {showProfessionalServices && <ProfessionalServicesContent />}
                  {showAbout && <AboutContent />}
                  {showPartner && <PartnerContent />}
                  {showContact && <ContactContent onLearnMore={handleContactLearnMore} />}
                  {showDesignTool && <DesignToolContent onLearnMore={handleDesignToolLearnMore} />}
                  {showConfigure && <ConfigureContent />}
                  {showNearestShowroom && <NearestShowroomContent />}
                </div>
              </div>
            ) : (
              <>
                {/* LEFT NAV */}
                <div className={`${isMobile ? 'w-full' : 'w-full'} p-6 ${!isMobile ? 'border-r border-gray-200' : ''} overflow-y-auto`}>
                  <button onClick={leave} className="mb-8 hover:opacity-70 transition">
                    <FiX className="text-3xl text-black" />
                  </button>

                  <nav className="space-y-1">
                    {MENU.map((item, i) => {
                      const activeRow = i === active;
                      const hoverRow = i === hover;

                      return (
                        <motion.div
                          key={item.label}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: -20, opacity: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.23, 1, 0.32, 1], // Even smoother cubic bezier
                            delay: open ? i * 0.06 : 0 // Further reduced delay
                          }}
                          onMouseEnter={() => setHover(i)}
                          onMouseLeave={() => setHover(null)}
                          onClick={() => navigate(i)}
                          whileHover={{ x: 4, transition: { duration: 0.15, ease: "easeOut" } }}
                          className={`flex items-center justify-between px-4 py-3 rounded-lg cursor-pointer select-none
                                     transition-all duration-200 group
                                     ${activeRow
                              ? "bg-gray-200 font-semibold shadow-sm"
                              : "hover:bg-gray-100"
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <SmartLottie src={item.icon} hover={hoverRow} label={item.label} />
                            <span className="text-[15px] text-gray-800 font-poppins">{item.label}</span>
                          </div>

                          <motion.div
                            animate={{ x: hoverRow ? 6 : 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={(e) => handleChevronClick(e, item)}
                          >
                            {(item.label === "Products" && showProducts) || (item.label === "Inspiration" && showInspiration) || (item.label === "Professional Services" && showProfessionalServices) || (item.label === "About Limi" && showAbout) || (item.label === "Be a partner" && showPartner) || (item.label === "Contact" && showContact) || (item.label === "Design Tool" && showDesignTool) || (item.label === "Nearest Showroom" && showNearestShowroom) || (item.label === "Configure" && showConfigure) ? (
                              <FiChevronDown className="text-gray-600" />
                            ) : (
                              <FiChevronRight className="text-gray-600" />
                            )}
                          </motion.div>
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                {/* RIGHT FLOATING VISUALS (desktop only) */}
                {!isMobile && (
                  <div className="hidden md:flex flex-col gap-6 w-full bg-[#E6E8ED] overflow-y-auto">
                    {showProducts ? (
                      <ProductModules />
                    ) : showInspiration ? (
                      <InspirationContent />
                    ) : showProfessionalServices ? (
                      <ProfessionalServicesContent />
                    ) : showAbout ? (
                      <AboutContent />
                    ) : showPartner ? (
                      <PartnerContent />
                    ) : showContact ? (
                      <ContactContent onLearnMore={handleContactLearnMore} />
                    ) : showDesignTool ? (
                      <DesignToolContent onLearnMore={handleDesignToolLearnMore} />
                    ) : showConfigure ? (
                      <ConfigureContent />
                    ) : showNearestShowroom ? (
                      <NearestShowroomContent />
                    ) : (
                      <>
                        <div className="p-8">
                          <DesktopCard title="Our Story" onClick={() => { leave(); router.push("/OurPhilosophy?scrollTo=story"); }} />
                          <div className="mb-6"></div>
                          <DesktopCard title="Our Philosophy" onClick={() => { leave(); router.push("/OurPhilosophy"); }} />
                          <div className="mb-6"></div>
                          <DesktopCard title="Our Team" onClick={() => { leave(); router.push("/OurTeam"); }} />
                        </div>
                      </>
                    )}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
