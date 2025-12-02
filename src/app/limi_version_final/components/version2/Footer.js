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
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);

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
            <p className="text-2xl font-semibold">Newsletter</p>
            <p className="text-white mb-4">Latest news directly to your inbox</p>
            <button onClick={() => setIsSubscribeOpen(true)} className="px-6 py-2 border border-white rounded-sm bg-white text-black transition-colors hover:bg-gray-100">
              Subscribe
            </button>
          </div>

          {/* Locations Column */}
          <div className="mb-8 md:mb-0">
            <p className="text-2xl font-semibold ">Locations & Contact</p>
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
            <p className="text-2xl font-semibold">Social Media</p>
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
              <ul className="space-y-6 text-lg font-medium">
                {['About', 'FAQ', 'Find a store', 'Contact Us'].map((link, i) => {
                  let href = '#';
                  if (link === 'Contact Us') href = '/Contact-us';
                  else if (link === 'About') href = '/OurPhilosophy';
                  else if (link === 'FAQ') href = '/Contact-us#faq';
                  else if (link === 'Find a store') href = '/Find-a-store';

                  return (
                    <li key={i}>
                      <Link
                        href={href}
                        className="text-white transition-colors hover:text-gray-300"
                      >
                        {link}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <ul className="space-y-6 text-lg font-medium">
                {['Career', 'Downloads', 'Partnership'].map((link, i) => (
                  <li key={i}>
                    {link === 'Career' ? (
                      <Link href="/Career" className="text-white transition-colors hover:text-gray-300">{link}</Link>
                    ) : link === 'Downloads' ? (
                      <Link href="/Downloads" className="text-white transition-colors hover:text-gray-300">{link}</Link>
                    ) : (
                      <Link href="/PartenerShips" className="text-white transition-colors hover:text-gray-300">{link}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-6 text-lg font-medium">
                {['Privacy Policy', 'Refund Policy'].map((link, i) => (
                  <li key={i}>
                    {link === 'Privacy Policy' ? (
                      <Link href="/Privacy-Policy" className="text-white transition-colors hover:text-gray-300">{link}</Link>
                    ) : (
                      <Link href="/Refund-Policy" className="text-white transition-colors hover:text-gray-300">{link}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-6 text-lg font-medium">
                {['Tutorials', 'Press'].map((link, i) => (
                  <li key={i}>
                    {link === 'Tutorials' ? (
                      <Link href="/Tutorials" className="text-white transition-colors hover:text-gray-300">{link}</Link>
                    ) : (
                      <Link href="/Press" className="text-white transition-colors hover:text-gray-300">{link}</Link>
                    )}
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
            <p className="text-white text-sm mt-2">Invisible by design, Intelligent by nature</p>
          </div>
          <div className="flex flex-col items-center space-y-2">
           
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
      {isSubscribeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="subscribe-title" onMouseDown={() => setIsSubscribeOpen(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer" />
          <div className="relative bg-white rounded-2xl p-6 md:p-8 max-w-md w-full shadow-xl" onMouseDown={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <div>
                <h3 id="subscribe-title" className="text-2xl font-bold text-gray-900">Subscribe</h3>
                <p className="text-sm text-gray-500 mt-1">Get LIMI AI updates in your inbox</p>
              </div>
              <button onClick={() => setIsSubscribeOpen(false)} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none" aria-label="Close modal">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            <form onSubmit={(e)=>{e.preventDefault(); setIsSubscribeOpen(false);}}>
              <label htmlFor="subscribe-email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input id="subscribe-email" name="email" type="email" required autoComplete="email" inputMode="email" className="w-full px-4 py-2.5 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent" placeholder="you@example.com" />
              <button type="submit" className="mt-4 w-full py-3 px-4 rounded-md text-white bg-black hover:bg-gray-900 transition">Subscribe</button>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
