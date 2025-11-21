"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FiMenu, FiHeart, FiShoppingBag, FiMapPin, FiUser } from "react-icons/fi";
import { usePathname } from "next/navigation"; 

const HeroTopBar = ({ onMenuOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenu = () => {
    if (onMenuOpen) {
      onMenuOpen();
      return;
    }
    window.dispatchEvent(new CustomEvent("limi-menu-open"));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full px-4 md:px-6 pt-4 pb-4 transition-all duration-300 ease-in-out transform ${
        isScrolled
          ? "bg-black/80 backdrop-blur-sm -translate-y-full hover:translate-y-0"
          : "bg-gradient-to-b from-black to-transparent pt-10"
      }`}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="flex items-center space-x-2 cursor-pointer z-50"
          onClick={handleMenu}
        >
          <FiMenu className="text-white text-2xl" />
          <span className="text-white font-medium">MENU</span>
        </button>

        <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2">
          <Image
            src="/logo/logo-white.svg"
            alt="Logo"
            width={120}
            height={40}
            className="w-auto h-10"
            priority
          />
        </div>

        <div className="sm:hidden">
          <Image
            src="/logo/logo-white.svg"
            alt="Logo"
            width={100}
            height={34}
            className="w-auto h-8"
            priority
          />
        </div>

        <div className="hidden sm:flex items-center space-x-6">
          <FiHeart className="text-white text-2xl cursor-pointer" />
          <FiShoppingBag className="text-white text-2xl cursor-pointer" />
          <FiMapPin className="text-white text-2xl cursor-pointer" />
          <FiUser className="text-white text-2xl cursor-pointer" />
        </div>
      </div>
    </header>
  );
};

export default HeroTopBar;
