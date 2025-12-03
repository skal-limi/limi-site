"use client";

import React, { useState, useEffect, useRef, memo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { FiX, FiChevronRight, FiChevronDown, FiSearch, FiGlobe } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import aboutImage from "@/assets/images/about.png";
import designImage from "@/assets/images/design.png";


// -----------------------------------------------------
// MENU CONFIG
// -----------------------------------------------------
// MENU CONFIG
// -----------------------------------------------------
const MENU = [
  // { label: "Home", path: "/limi_version_final" },
  { label: "About Limi", path: "/About-us" },
  { label: "Products", path: "/Products" },
  { label: "Inspiration", path: "/Inspiration" },
  { label: "Configure", path: "/Configure", hasSubContent: true },
  { label: "Professionals", path: "/Professional-Services" },
  { label: "Find Nearest Showroom", path: "/Nearest-Showroom", hasSubContent: true },
  { label: "Be a partner", path: "/PartenerShips" },
  { label: "Contact", path: "/Contact-us" },
];


// -----------------------------------------------------
// DESKTOP CARD (Re-designed: softer shadow + premium spacing)
// -----------------------------------------------------
const DesktopCard = memo(({ title, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.03, y: -3 }}
    transition={{ duration: 0.35, ease: "easeOut" }}
    onClick={onClick}
    className="w-[220px] bg-white rounded-2xl p-6 h-40 flex flex-col justify-between shadow-sm
               hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] transition-all cursor-pointer"
  >
    <div />
    <div className="flex justify-between items-center">
      <span style={{ fontFamily: 'Amenti, sans-serif' }} className="font-medium text-[21px] tracking-[0.3px] text-[#111111]">
        {title}
      </span>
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
const AboutContent = ({ onClose }) => {
  const router = useRouter();

  const handleCardClick = (path) => {
    // Close the sidebar with a small delay to allow the click animation to complete
    setTimeout(() => {
      if (onClose) onClose();
    }, 100);
    router.push(path);

    // Only force a reload for the base OurPhilosophy page.
    // For the story variant (?scrollTo=story) we rely on the query param
    // and avoid reloading so the scroll logic can work reliably.
    if (path === "/OurPhilosophy") {
      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.location.reload();
        }
      }, 100);
    }
  };

  return (
    <div className="w-full p-8">
      <DesktopCard
        title="Our Story"
        onClick={() => handleCardClick("/OurPhilosophy?scrollTo=story")}
      />
      <div className="mb-6"></div>
      <DesktopCard
        title="Our Philosophy"
        onClick={() => handleCardClick("/OurPhilosophy")}
      />
      <div className="mb-6"></div>
      <DesktopCard
        title="Our Team"
        onClick={() => handleCardClick("/OurTeam")}
      />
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
        <p className="text-[22px] font-semibold text-black mb-3 text-left">
          Limi near you
        </p>
        <p className="text-[18px] leading-[1.4] text-black text-left mb-5 font-poppins">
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
            className="w-full border border-gray-300 text-black rounded-md h-[38px] pl-9 text-[13px] font-poppins outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>

        {/* Use My Location */}
        <button className="px-4 py-[3px] text-[12px] text-black font-poppins rounded-full border border-gray-300 transition mb-6 flex items-center gap-2">
          <FiGlobe className="text-gray-500" size={14} />
          <span>Use My Location</span>
        </button>

        {/* Divider */}
        <div className="w-full h-[1.5px] bg-gray-400 my-6"></div>

        {/* Centered Section */}
        <div className="text-center">

          {/* Current Showrooms */}
          <h4 className="text-[13px] font-amenti font-semibold text-black mb-7">
            Our Current Showrooms
          </h4>
          <p className="text-[17px] text-gray-500 mb-5 font-poppins">Glasgow | United Kingdom</p>
          <p className="text-[17px] text-gray-500 mb-8 font-poppins">Zhongshan | China</p>

          {/* Launching */}
          <h4 className="text-[13px] font-amenti font-semibold text-black mb-5">
            Our Launching Showrooms
          </h4>
          <p className="text-[17px] text-gray-500 mb-5 font-poppins">Dubai | United Arab Emirates</p>
          <p className="text-[17px] text-gray-500 font-poppins">Copenhagen | Denmark</p>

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
  show: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

const ConfigureContent = () => {
  const router = useRouter();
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
          className="pb-4 mb-4 cursor-pointer"
          onClick={() => router.push("/configurator")}
        >
          <div className="flex items-center justify-between mb-1">
            <motion.h4
              variants={textHover}
              style={{ fontFamily: 'Amenti, sans-serif' }}
              className="text-[20px] font-medium text-[#1B1B1B] leading-none"
            >
              Experience Now
            </motion.h4>

            <motion.span variants={arrowHover} className="text-[17px] text-black">
              &gt;
            </motion.span>
          </div>

          {/* Divider immediately under the heading line (matches screenshot) */}
          <div className="w-full border-b-2 border-gray-400 mb-3" />


          <p className="text-[15px] leading-[1.45] text-[#1B1B1B] font-poppins">
            Try our unique 3D Configurator to help design your own Limi system
            to match your interior space and need.
          </p>
        </motion.div>

        {/* Join Now */}
        <motion.div initial="rest" whileHover="hover" className="pb-4 mb-4 cursor-pointer">
          <div className="flex items-center mb-1">
            <motion.h4
              variants={textHover}
              style={{ fontFamily: 'Amenti, sans-serif' }}
              className="text-[20px] font-medium text-[#1B1B1B] mr-2 leading-none"
            >
              Join Now
            </motion.h4>

            <motion.span variants={arrowHover} className="text-[17px] text-black">
              &gt;
            </motion.span>
          </div>

          {/* Divider placed exactly where shown — small gap before paragraph */}
          <div className="w-[40%] border-b-2 border-gray-400 mb-3" />


          <p className="text-[15px] leading-[1.45] text-[#1B1B1B] font-poppins">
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
  const [openBase, setOpenBase] = useState(true);
  const [openLight, setOpenLight] = useState(false);
  const [openSense, setOpenSense] = useState(false);
  const [openInteract, setOpenInteract] = useState(false);
  const [openSubscription, setOpenSubscription] = useState(false);

  const modules = [
    { title: "Modules", type: "header" },

    { title: "Base Module", items: ["Ceiling", "Wall", "Floor", "Table"], toggle: openBase, setToggle: setOpenBase },

    { title: "Light Module", items: ["SL-B", "SL-T", "SL-N", "Chandelier"], toggle: openLight, setToggle: setOpenLight },

    { title: "Sense Module", items: ["— In development —"], toggle: openSense, setToggle: setOpenSense },

    { title: "Interact Module", items: ["— In development —"], toggle: openInteract, setToggle: setOpenInteract },

    { title: "Limi Subscription", items: ["Personal Home", "Commercial"], toggle: openSubscription, setToggle: setOpenSubscription }
  ];

  return (
    <div className="w-full p-8 pt-6 flex justify-start pl-20">
      <div className="space-y-6 w-full" style={{ marginTop: "50px" }}>
        {modules.map((module, index) => (
          <div key={index}>

            {/* Header */}
            {module.type === "header" ? (
              <p className="text-xl font-semibold text-gray-800 pb-2 mb-4 border-b border-gray-300">
                {module.title}
              </p>
            ) : (
              <>
                {/* Toggle Row */}
                <div
                  className="flex items-center justify-between cursor-pointer mb-3 select-none pr-6"
                  onClick={() => module.setToggle(!module.toggle)}
                >
                  <h4 className="text-lg font-medium text-gray-800 font-amenti">
                    {module.title}
                  </h4>

                  <FiChevronDown
                    className={`text-gray-700 transition-transform duration-200 ${module.toggle ? "rotate-180" : ""
                      }`}
                  />
                </div>

                {/* Dropdown */}
                {module.toggle && (
                  <div className="space-y-2 pl-4">
                    {module.items.map((item, idx) => (
                      <div key={idx} className="text-base text-gray-600 font-poppins">
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </>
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
  const [open, setOpen] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const [showInspiration, setShowInspiration] = useState(false);
  const [showProfessionalServices, setShowProfessionalServices] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [showPartner, setShowPartner] = useState(false);
  const [showTeam, setShowTeam] = useState(true);
  const [showContact, setShowContact] = useState(false);
  const [showDesignTool, setShowDesignTool] = useState(false);
  const [showNearestShowroom, setShowNearestShowroom] = useState(false);
  const [showConfigure, setShowConfigure] = useState(false);
  const [showMobileContent, setShowMobileContent] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const matchedIndex = MENU.findIndex(i => i.path === pathname);
    if (matchedIndex !== -1) {
      setActive(matchedIndex);
    } else {
      const aboutIndex = MENU.findIndex(i => i.label === "About Limi");
      if (aboutIndex !== -1) {
        setActive(aboutIndex);
      }
    }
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

    // Close all sections first
    setShowProducts(false);
    setShowInspiration(false);
    setShowProfessionalServices(false);
    setShowAbout(false);
    setShowPartner(false);
    setShowContact(false);
    setShowDesignTool(false);
    setShowNearestShowroom(false);
    setShowConfigure(false);

    // Open the selected section if it's a section with content
    if (item.label === "Products") {
      setShowProducts(true);
    } else if (item.label === "Inspiration") {
      setShowInspiration(true);
    } else if (item.label === "Professionals") {
      setShowProfessionalServices(true);
    } else if (item.label === "About Limi") {
      setShowAbout(true);
    } else if (item.label === "Be a partner") {
      setShowPartner(true);
    } else if (item.label === "Contact") {
      setShowContact(true);
    } else if (item.label === "Design Tool") {
      setShowDesignTool(true);
    } else if (item.label === "Find Nearest Showroom") {
      setShowNearestShowroom(true);
    } else if (item.label === "Configure") {
      setShowConfigure(true);
    } else {
      leave();
      router.push(item.path);
      return; // Exit early for non-expandable items
    }

    // Update active state and handle mobile view
    setActive(i);
    if (isMobile) setShowMobileContent(true);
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
            className={`fixed inset-0 flex w-full md:w-[47.5vw] ${isMobile && showMobileContent ? 'bg-[#E6E8ED]' : 'bg-white shadow-[0_0_30px_rgba(0,0,0,0.1)]'} overflow-hidden z-50`}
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
                  {showAbout && <AboutContent onClose={leave} />}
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
                          onClick={() => navigate(i)}
                          className="flex items-center justify-between px-4 py-3 rounded-lg cursor-pointer select-none transition-all duration-200 group"
                        >
                          <div className="flex items-center gap-3">
                            <p className={`text-[16px] font-medium  px-2 text-gray-800 ${activeRow ? "bg-gray-300  rounded" : ""}`}>
                              {item.label}
                            </p>
                          </div>

                          <motion.div
                            onClick={(e) => handleChevronClick(e, item)}
                            whileHover={{
                              x: [0, 3, -3, 3, 0],
                              transition: {
                                duration: 0.6,
                                ease: "easeInOut"
                              }
                            }}
                          >
                            <FiChevronRight className="text-gray-600" strokeWidth={2.5} />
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
                      <AboutContent onClose={leave} />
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
                          <DesktopCard
                            title="Our Story"
                            onClick={() => {
                              leave();
                              router.push("/OurPhilosophy?scrollTo=story");
                              // Force reload to ensure the URL parameter is processed
                              setTimeout(() => window.location.reload(), 100);
                            }}
                          />
                          <div className="mb-6"></div>
                          <DesktopCard
                            title="Our Philosophy"
                            onClick={() => {
                              leave();
                              router.push("/OurPhilosophy");
                              // Force reload to ensure we're on the default view
                              setTimeout(() => window.location.reload(), 100);
                            }}
                          />
                          <div className="mb-6"></div>
                          <DesktopCard
                            title="Our Team"
                            onClick={() => {
                              leave();
                              router.push("/OurTeam");
                            }}
                          />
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
