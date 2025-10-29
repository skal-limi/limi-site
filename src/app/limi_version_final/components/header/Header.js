"use client";

import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("About");

  const navLinks = [
    { label: "About", to: "about", offset: -100 },
    { label: "Technology", to: "technology", offset: 0 },
    { label: "Integration", to: "integration", offset: -80 },
    { label: "Modules", to: "modules", offset: 0 },
    { label: "Features", to: "features", offset: -40 },
    { label: "Contact", to: "contact", offset: -110 },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = (label) => {
    setActiveLink(label);
    setIsMenuOpen(false); // Close mobile menu when link is clicked
  };

  return (
    <header className="w-full bg-transparent border-b border-white/20 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
      <div className="flex justify-between items-center px-6 py-6 md:px-12 lg:px-0 max-w-7xl mx-auto">
        {/* Left Section - Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="block">
            <img src="/logo.svg" alt="LIMI AI Logo" className="h-8 w-auto" />
          </Link>
        </div>

        {/* Center Section - Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.label}
              to={link.to}
              smooth={false}
              spy={true}
              duration={400}
              offset={link.offset}
              className={`cursor-pointer text-sm font-medium transition-all duration-300 py-2 ${
                activeLink === link.label
                  ? "text-white font-semibold"
                  : "text-white/80 hover:text-white"
              }`}
              onClick={() => {
                handleLinkClick(link.label);
                const target = document.getElementById(link.to);
                if (target && window.lenis) {
                  window.lenis.scrollTo(target, { offset: link.offset || 0, duration: 0.6 });
                }
              }}
              activeClass="text-white font-semibold"
            >
              {link.label}
            </ScrollLink>
          ))}
        </nav>

        {/* Right Section - CTA Button & Mobile Menu */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* CTA Button (Desktop Only) */}
          <a
            href="https://www.limilighting.com/configurator"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-colors duration-300"
          >
            Try Our Configurator
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col justify-center w-6 h-6 bg-transparent border-none cursor-pointer p-0 space-y-1"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                isMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden bg-black/90 backdrop-blur-md border-t border-white/20 px-6 py-4 space-y-4 ${
          isMenuOpen ? "block" : "hidden"
        }`}
      >
        {navLinks.map((link) => (
          <ScrollLink
            key={link.label}
            to={link.to}
            smooth={false}
            spy={true}
            duration={600}
            offset={link.offset}
            className={`cursor-pointer block text-base font-medium py-3 border-b border-gray-100 transition-all duration-300 ${
              activeLink === link.label
                ? "text-white font-semibold"
                : "text-white/80 hover:text-white"
            }`}
            onClick={() => {
              handleLinkClick(link.label);
              const target = document.getElementById(link.to);
              if (target && window.lenis) {
                window.lenis.scrollTo(target, { offset: link.offset || 0, duration: 0.6 });
              }
            }}
            activeClass="text-white font-semibold"
          >
            {link.label}
          </ScrollLink>
        ))}
        {/* Mobile CTA Button */}
        <a
          href="https://www.limilighting.com/configurator"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-white text-black font-semibold text-center py-3.5 px-6 rounded-full mt-4 transition-all duration-300 hover:bg-gray-100"
        >
          Try Our Configurator
        </a>
        <Link
          href="#demo"
          className="block bg-[#54BA73] text-white font-semibold text-center py-3.5 px-6 rounded-md mt-4 transition-all duration-300 hover:bg-green-[#54BA73]"
        >
          Request a Demo
        </Link>
      </div>
    </header>
  );
}
