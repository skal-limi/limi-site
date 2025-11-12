"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube, FaEnvelope } from 'react-icons/fa';
import dynamic from 'next/dynamic';

// Dynamically import the modal to avoid SSR issues
const GetInTouchModal = dynamic(
  () => import('../FutureSection').then((mod) => mod.GetInTouchModal),
  { ssr: false }
);

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };
  return (
    <footer className="w-full bg-[#636466] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Top Row - Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Newsletter Column */}
          <div className="mb-8 md:mb-0">
            <h3 className="text-xl font-semibold mb-2">Newsletter</h3>
            <p className="text-white mb-4">Latest news directly to your inbox</p>
            <button className="px-6 py-2 border border-white rounded-sm bg-white text-black transition-colors">
              Subscribe
            </button>
          </div>

          {/* Locations Column */}
          <div className="mb-8 md:mb-0">
            <h3 className="text-xl font-semibold mb-2">Locations & Contact</h3>
            <p className="text-white mb-4">Find us at our global offices</p>
            <button 
              onClick={openModal}
              className="px-6 py-2 border border-white rounded-sm bg-white text-black transition-colors hover:bg-gray-100"
            >
              Get in Touch
            </button>
          </div>

          {/* Social Media Column */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Social Media</h3>
            <p className="text-white mb-4">Get in touch with us via social media</p>
            <div className="flex space-x-4">
              {[
                { 
                  platform: 'instagram', 
                  icon: <FaInstagram className="w-5 h-5 text-black group-hover:text-white" />, 
                  url: 'https://www.instagram.com/limi_uk?igsh=dmZlYzBiNDNxbzJz' 
                },
                { 
                  platform: 'facebook', 
                  icon: <FaFacebook className="w-5 h-5 text-black group-hover:text-white" />, 
                  url: 'https://www.facebook.com/share/16RcW7j9Yo/' 
                },
                { 
                  platform: 'linkedin', 
                  icon: <FaLinkedin className="w-5 h-5 text-black group-hover:text-white" />, 
                  url: 'https://www.linkedin.com/company/limi-ai/' 
                },
                { 
                  platform: 'youtube', 
                  icon: <FaYoutube className="w-5 h-5 text-black group-hover:text-white" />, 
                  url: 'https://youtube.com/@limi_ai?si=BikFmhXfcfhuq9H0' 
                }
              ].map(({ platform, icon, url }) => (
                <a 
                  key={platform}
                  href={url}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group w-10 h-10 rounded-sm bg-white border border-white flex items-center justify-center hover:bg-black transition-colors duration-300"
                  aria-label={platform}
                >
                  <span className="sr-only">{platform}</span>
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Row - Links */}
        <div className="border-t-2 border-gray-300 pt-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <ul className="space-y-6 text-xl font-medium">
                {['About', 'FAQ', 'Find a store', 'Contact Us'].map((link, i) => (
                  <li key={i}>
                    <a 
                      href="#" 
                      onClick={link === 'Contact Us' ? openModal : undefined}
                      className="text-white transition-colors hover:text-gray-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-6 text-xl font-medium">
                {['Career', 'Downloads', 'Partnership'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-6 text-xl font-medium">
                {['Privacy Policy', 'Refund Policy'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-6 text-xl font-medium">
                {['Tutorials', 'Press'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Row - Logo and Copyright */}
        <div className=" pt-8 text-center">
          <div className="mb-1">
            <Image 
              src="/logo/logo.svg" 
              alt="LIMI Logo" 
              width={300} 
              height={100} 
              className="mx-auto"
            />
            <p className="text-white text-sm mt-2">Invisible BY design, Intelligent by nature</p>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="flex items-center space-x-2 text-sm text-white">
              <FaEnvelope className="text-white" />
              <a 
                href="#" 
                onClick={openModal}
                className="hover:underline"
              >
                Contact Us
              </a>
            </div>
            <div className="text-sm text-white">
              © {new Date().getFullYear()} LIMI. All rights reserved.
            </div>
          </div>
        </div>
      </div>
      <GetInTouchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </footer>
  );
};

export default Footer;
