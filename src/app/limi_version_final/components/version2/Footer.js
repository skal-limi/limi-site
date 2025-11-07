"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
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
            <button className="px-6 py-2 border border-white rounded-sm bg-white text-black transition-colors">
              Get in Touch
            </button>
          </div>

          {/* Social Media Column */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Social Media</h3>
            <p className="text-white mb-4">Get in touch with us via social media</p>
            <div className="flex space-x-4">
              {['instagram', 'twitter', 'linkedin', 'youtube'].map((platform) => (
                <a 
                  key={platform}
                  href={`https://${platform}.com`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-sm bg-white border border-white flex items-center justify-center hover:bg-gray-800 transition-colors"
                  aria-label={platform}
                >
                  <span className="sr-only">{platform}</span>
                  <span className="text-xl">
                    {platform === 'instagram' && ''}
                    {platform === 'twitter' && ''}
                    {platform === 'linkedin' && ''}
                    {platform === 'youtube' && ''}
                  </span>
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
                {['About', 'FAQ', 'Find a store'].map((link, i) => (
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
          <div className="text-sm text-white">
            © {new Date().getFullYear()} LIMI. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
