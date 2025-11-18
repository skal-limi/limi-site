import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiMenu, FiX, FiHeart, FiShoppingBag, FiMapPin, FiUser, FiChevronRight } from 'react-icons/fi';

const FinalHeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(0); // Set default to About Limi
  const [mobileExpandedItem, setMobileExpandedItem] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const heroTextRef = useRef(null);

  // Check if we're on mobile after component mounts (client-side only)
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
      }
    };
    
    // Set initial values
    checkIfMobile();
    handleScroll();
    
    // Add event listeners
    window.addEventListener('resize', checkIfMobile);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', checkIfMobile);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isScrolled]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    const handleScroll = (e) => {
      if (isMenuOpen) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
      window.addEventListener('scroll', handleScroll, { passive: false });
    } else {
      document.body.style.overflow = 'auto';
      document.body.style.position = 'static';
      document.body.style.width = 'auto';
      document.body.style.height = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      document.body.style.position = 'static';
      document.body.style.width = 'auto';
      document.body.style.height = 'auto';
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMenuOpen]);

  // Top-to-bottom animation for hero text
  useEffect(() => {
    const initAnimation = async () => {
      const { gsap } = await import("gsap");
      
      if (heroTextRef.current) {
        // Set initial state (above viewport)
        gsap.set(heroTextRef.current, { opacity: 0, y: -50 });
        
        // Animate from top to bottom
        gsap.to(heroTextRef.current, {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.5
        });
      }
    };
    
    initAnimation();
  }, []);
  return (
    <div className="relative h-screen w-full bg-black overflow-visible pt-[76px] sm:pt-[96px]">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        >
          <source src="/limiFinal/base_new.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 w-full px-6 sm:px-8 pt-4 pb-4 transition-all duration-300 ease-in-out transform ${
          isScrolled 
            ? 'bg-black/80 backdrop-blur-sm -translate-y-full hover:translate-y-0' 
            : 'bg-gradient-to-b from-black to-transparent pt-10'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Left - Menu - Always visible */}
          <div
            className="flex items-center space-x-2 cursor-pointer z-50"
            onClick={() => setIsMenuOpen(true)}
          >
            <FiMenu className="text-white text-2xl" />
            <span className="text-white font-medium">MENU</span>
          </div>

          {/* Center - Logo - Hidden on mobile, visible on sm and up */}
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

          {/* Right - Logo on mobile, Icons on larger screens */}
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

          {/* Icons - Hidden on mobile, visible on sm and up */}
          <div className="hidden sm:flex items-center space-x-6">
            <FiHeart className="text-white text-2xl cursor-pointer" />
            <FiShoppingBag className="text-white text-2xl cursor-pointer" />
            <FiMapPin className="text-white text-2xl cursor-pointer" />
            <FiUser className="text-white text-2xl cursor-pointer" />
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-end pb-[8rem] px-6 sm:px-20">
        <div className="max-w-3xl text-white">
          <p ref={heroTextRef} className="text-5xl md:text-5xl font-medium mb-2 leading-tight w-full">
            Introducing<br />
            <span className="text-white">Ambient Intelligent</span>
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('modules-showcase');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="inline-block rounded-md mt-8 px-4 mb-10 py-1 border-2 border-white/85 text-white font-medium hover:bg-white hover:text-black transition-colors duration-300"
          >
            Discover more
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-y-0 left-0 z-[9999] transition-all duration-500 ease-in-out transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          } sm:w-[50%] w-[100%] bg-white flex overflow-hidden`}
      >
        {/* Left Side - Menu Items */}
        <div className="sm:w-[60%] w-[100%] h-full overflow-y-auto bg-white p-6">
          <div className="flex justify-between items-center mb-12">

            <button
              onClick={() => setIsMenuOpen(false)}
              className="cursor-pointer text-black p-2"
              aria-label="Close menu"
            >
              <FiX className="text-2xl" />
            </button>
             <div className="sm:hidden flex items-center space-x-6">
            <FiHeart className="text-black text-2xl cursor-pointer" />
            <FiShoppingBag className="text-black text-2xl cursor-pointer" />
            <FiMapPin className="text-black text-2xl cursor-pointer" />
            <FiUser className="text-black text-2xl cursor-pointer" />
          </div>
          </div>

          <nav className="space-y-1">
            {[
              { title: 'About Limi', content: 'Learn about our story and values' },
              { title: 'Products', content: 'Explore our product range' },
              { title: 'Inspiration', content: 'Get inspired by our designs' },
              { title: 'Design Tool', content: 'Create your perfect space' },
              { title: 'Professional Services', content: 'Our expert services' },
              { title: 'Find nearest Showroom', content: 'Locate a showroom near you' },
              { title: 'Be a partner', content: 'Join our partner network' }
            ].map((item, index) => (
              <div key={index} className="flex flex-col">
                <div
                  className={`group flex items-center justify-between py-4 px-4 text-xl text-gray-900 transition-all duration-300 cursor-pointer rounded ${activeItem === index ? 'bg-[#BCBDC0] text-black font-medium' : 'hover:bg-gray-100'
                    }`}
                  onClick={() => {
                    if (isMobile) { // Mobile
                      setMobileExpandedItem(mobileExpandedItem === index ? null : index);
                    } else { // Desktop
                      setActiveItem(activeItem === index ? null : index);
                    }
                  }}
                >
                  <span>{item.title}</span>
                  <span className={`transition-transform duration-300 ${(isMobile ? mobileExpandedItem === index : activeItem === index) ? 'rotate-90' : ''}`}>
                    &gt;
                  </span>
                </div>

                {/* Mobile Accordion Content */}
                {/* Mobile Accordion Content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobile && mobileExpandedItem === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="pb-3 mt-2">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      {index === 0 && (
                        <div className="space-y-3">
                          <div className="bg-white p-3 rounded-lg">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">Our Story</span>
                              <span>→</span>
                            </div>
                          </div>
                          <div className="bg-white p-3 rounded-lg">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">Our Philosophy</span>
                              <span>→</span>
                            </div>
                          </div>
                        </div>
                      )}
                      {index === 1 && (
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium mb-1">Base Module</h4>
                            <ul className="pl-4 space-y-1 text-gray-700">
                              <li>• Ceiling</li>
                              <li>• Wall</li>
                              <li>• Floor</li>
                              <li>• Table</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-medium">Light Module</h4>
                          </div>
                          <div>
                            <h4 className="font-medium">Sense Module</h4>
                          </div>
                          <div>
                            <h4 className="font-medium">Limi Subscription</h4>
                          </div>
                        </div>
                      )}
                      {index > 1 && (
                        <div className="text-gray-700">
                          {item.content}
                          <button className="mt-3 w-full py-2 border border-gray-300 rounded-md hover:bg-gray-100">
                            Learn More
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Right Side - Expanded Content */}
        <div className={`hidden sm:block w-0 sm:w-[40%] h-full bg-gray-200 p-8 transition-all duration-300 ${activeItem !== null ? 'opacity-100' : 'opacity-0'
          }`}>
          {activeItem !== null && (
            <div className="h-full pt-24">
              <div className={activeItem === 1 ? "w-full" : "text-center"}>
                {activeItem === 1 ? (
                  <div className="w-full text-left">
                    <h4 className="text-2xl font-medium mb-2">Modules</h4>
                    <div className="border-b border-black mb-2"></div>
                    <div className="space-y-4">
                      <div className="pb-4">
                        <h4 className="text-2xl font-medium mb-2">Base Module</h4>
                        <ul className="space-y-1 text-gray-700">
                          <li>Ceiling</li>
                          <li>Wall</li>
                          <li>Floor</li>
                          <li>Table</li>
                        </ul>
                      </div>

                      <h4 className="font-medium text-2xl mb-2">Light Module</h4>


                      <div className="pb-4">
                        <h4 className="font-medium text-2xl mb-2">Sense Module</h4>
                      </div>

                      <div className="pt-2">
                        <h4 className="font-medium text-2xl">Limi Subscription</h4>
                      </div>
                    </div>
                  </div>
                ) : activeItem === 0 ? (
                  <div className="w-full space-y-4">
                    {/* First Card */}
                    <div className="bg-white rounded-2xl p-6 flex flex-col h-48">
                      <div className="flex-1"></div>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-medium">Our Story</span>
                        <button className="flex items-center space-x-2">
                          <span className="text-2xl">→</span>
                        </button>
                      </div>
                    </div>

                    {/* Second Card */}
                    <div className="bg-white rounded-2xl p-6 flex flex-col h-48">
                      <div className="flex-1"></div>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-medium">Our Philosophy</span>
                        <button className="flex items-center space-x-2">
                          <span className="text-2xl">→</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-medium mb-4">
                      {[
                        'Products',
                        'Inspiration',
                        'Design Tool',
                        'Professional Services',
                        'Find nearest Showroom',
                        'Be a partner'
                      ][activeItem - 1]}
                    </h3>
                    <p className="text-gray-700">
                      {[
                        'Discover our wide range of high-quality products for your home.',
                        'Get inspired by our latest designs and trends in home decor.',
                        'Use our interactive design tool to visualize your space.',
                        'Explore our professional services to bring your vision to life.',
                        'Visit one of our showrooms to experience our products in person.',
                        'Join our network of partners and grow your business with us.'
                      ][activeItem - 1]}
                    </p>
                    <button className="mt-6 px-6 py-2 border-2 border-black text-black hover:bg-black hover:text-white transition-colors duration-300">
                      Learn More
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-30 transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setIsMenuOpen(false)}
      />
    </div>
  );
};

export default FinalHeroSection;
