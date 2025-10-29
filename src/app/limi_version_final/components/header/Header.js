"use client";

import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import Link from "next/link";
import Button from "../../../components/ui/Button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("About");

  const navLinks = [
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

  // Track if header is over a white section
  const [isLight, setIsLight] = useState(false);
  useEffect(() => {
    function onScroll() {
      const lightSections = document.querySelectorAll('.light-section-white');
      const header = document.getElementById('main-header');
      if (!header || !lightSections.length) return;
      const headerRect = header.getBoundingClientRect();
      let overlaps = false;
      lightSections.forEach(section => {
        const sectionRect = section.getBoundingClientRect();
        if (
          headerRect.bottom > sectionRect.top &&
          headerRect.top < sectionRect.bottom
        ) {
          overlaps = true;
        }
      });
      setIsLight(overlaps);
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="main-header" className={`w-full bg-transparent border-b border-white/20 backdrop-blur-md fixed top-0 left-0 right-0 px-4 sm:px-8 z-50${isLight ? ' header-light' : ''}`}>
      <div className="flex justify-between items-center px-6 py-6 md:px-12 lg:px-0 max-w-7xl mx-auto">
        {/* Left Section - Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="block">
            <img src={isLight ? "/logo-black.svg" : "/logo.svg"} alt="LIMI AI Logo" className="h-8 w-auto" />
          </Link>
        </div>

        {/* Center Section - Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.label}
              to={link.to}
              href={`#${link.to}`}
              smooth={false}
              spy={true}
              duration={400}
              offset={link.offset}
              className={`cursor-pointer text-sm font-medium transition-all duration-300 py-2 ${
                isLight
                  ? activeLink === link.label
                    ? "text-black"
                    : "text-black/80 hover:text-black"
                  : activeLink === link.label
                    ? "text-white"
                    : "text-white/80 hover:text-white"
              }`}
              onClick={() => {
                handleLinkClick(link.label);
                const target = document.getElementById(link.to);
                if (target && window.lenis) {
                  window.lenis.scrollTo(target, { offset: link.offset || 0, duration: 0.6 });
                }
              }}
              activeClass={isLight ? "text-black" : "text-white"}
            >
              {link.label}
            </ScrollLink>
          ))}
        </nav>

        {/* Right Section - CTA Button & Mobile Menu */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* CTA Button (Desktop Only) */}
          <div className="hidden md:flex">
            <Button
              as="a"
              href="https://www.limilighting.com/configurator"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="hidden md:inline-flex"
            >
              Try Our Configurator
            </Button>
          </div>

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
            href={`#${link.to}`}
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
        <Button
          as="a"
          href="https://www.limilighting.com/configurator"
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          className="block font-semibold text-center mt-4"
        >
          Try Our Configurator
        </Button>
 
      </div>
    </header>
  );
}
