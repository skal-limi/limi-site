"use client";

import React, { useState, useCallback, memo, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { FiX, FiChevronRight } from "react-icons/fi";

const menuItems = [
  { label: "Home", path: "/limi_version_final" },
  { label: "About Limi", path: "/About-us" },
  { label: "Products", path: "/Products" },
  { label: "Design Tool", path: "/configurator" },
  { label: "Be a partner", path: "/PartenerShips" },
  { label: "Contact", path: "/Contact-us" },
];

// Reusable Desktop Card
const DesktopCard = memo(({ title, onClick }) => (
  <button
    onClick={onClick}
    className="
      w-full bg-white rounded-2xl p-6 h-40 flex flex-col justify-between 
      shadow-sm hover:bg-gray-50 transition will-change-transform cursor-pointer
    "
  >
    <div className="flex-1" />
    <div className="flex justify-between items-center">
      <span className="text-lg font-medium">{title}</span>
      <span className="text-2xl">→</span>
    </div>
  </button>
));
DesktopCard.displayName = "DesktopCard";

export default function LimiSidebarExact({ onClose }) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // Set active index based on current route
  useEffect(() => {
    const currentRouteIndex = menuItems.findIndex(item => item.path === pathname);
    if (currentRouteIndex !== -1) {
      setActiveIndex(currentRouteIndex);
    }
  }, [pathname]);

  // Trigger animation on mount
  useEffect(() => {
    setIsOpen(true);
  }, []);

  // Handle close with animation
  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      onClose();
    }, 500); // Match the transition duration
  };

  // callback to prevent re-creations
  const handleNavigation = useCallback(
    (index, section = null) => {
      const item = menuItems[index];
      if (!item?.path) return;

      handleClose();

      const url = section ? `${item.path}?scrollTo=${section}` : item.path;
      router.push(url, { scroll: false });
    },
    [handleClose, router]
  );

  // Handle card navigation - goes to specific pages based on section
  const handleCardNavigation = useCallback(
    (section) => {
      handleClose();
      if (section === "values") {
        router.push("/OurPhilosophy", { scroll: false });
      } else if (section === "story") {
        router.push("/OurPhilosophy?scrollTo=story", { scroll: false });
      } else {
        const url = `/About-us?scrollTo=${section}`;
        router.push(url, { scroll: false });
      }
    },
    [handleClose, router]
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-40 bg-black/50 backdrop-blur-sm
          transition-opacity duration-500 ease-out
          ${isOpen ? 'opacity-100' : 'opacity-0'}
        `}
        onClick={handleClose}
        aria-hidden="true"
      />
      
      {/* Sidebar */}
      <div
        className={`
          fixed inset-0 z-50 h-screen 
          bg-white shadow-xl flex
          transition-transform duration-500 ease-out
          overflow-hidden w-full md:w-[45vw]
          will-change-transform
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        aria-modal="true"
        role="dialog"
      >
      {/* LEFT COLUMN */}
      <div className="w-full h-full bg-white p-6 border-r border-gray-200 overflow-y-auto">
        
        {/* Close Button */}
        <button
          className="text-black mb-8 cursor-pointer hover:opacity-70 transition-opacity"
          onClick={handleClose}
          aria-label="Close Sidebar"
        >
          <FiX className="text-2xl" />
        </button>

        {/* Menu */}
        <nav className="space-y-2" role="navigation">
          {menuItems.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={item.label}
                onClick={() => {
                  setActiveIndex(index);
                  handleNavigation(index);
                }}
                className={`
                  w-full flex items-center justify-between 
                  px-4 py-3 rounded text-[15px] select-none
                  transition-all duration-200 cursor-pointer
                  ${
                    isActive
                      ? "bg-gray-200 text-black font-medium"
                      : "text-black hover:bg-gray-100"
                  }
                `}
              >
                <span className="truncate">{item.label}</span>
                <FiChevronRight
                  className={`
                    transition-transform duration-200
                    ${isActive ? "rotate-90" : ""}
                  `}
                />
              </button>
            );
          })}
        </nav>
      </div>

      {/* RIGHT COLUMN (DESKTOP ONLY) */}
      <div
        className="
          hidden md:flex flex-col space-y-6 
          w-full h-full bg-[#E6E8ED] p-8 overflow-y-auto
        "
      >
        <DesktopCard
          title="Our Story"
          onClick={() => handleCardNavigation("story")}
        />
        <DesktopCard
          title="Our Philosophy"
          onClick={() => handleCardNavigation("values")}
        />
        {/* <DesktopCard
          title="Our Team"
          onClick={() => handleCardNavigation("team")}
        /> */}
      </div>
    </div>
    </>
  );
}
