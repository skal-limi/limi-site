"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { renderBrandLogo } from "./brandLogos";
import Button from '../../../components/ui/Button';
import dynamic from 'next/dynamic';

// Dynamically import the modal to avoid SSR issues
const GetInTouchModal = dynamic(
  () => import('../FutureSection').then(mod => mod.GetInTouchModal),
  { 
    ssr: false,
    loading: () => null
  }
);

gsap.registerPlugin(ScrollTrigger);

export default function IntegrationShowcaseSection() {
  const sectionRef = useRef(null);
  const iconsPanelRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);
  const ctaRef = useRef(null);
  const columnRefs = useRef([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 10 different icons for each column - 40 total integrations
  const allIcons = [
    { name: "WhatsApp", icon: "/svg/Size=Large, Brand=whatsapp.svg", color: "#25D366" },
    { name: "Stripe", icon: "/svg/Size=Large, Brand=stripe.svg", color: "#635BFF" },
    { name: "Telegram", icon: "/svg/Size=Large, Brand=telegram.svg", color: "#26A5E4" },
    { name: "Instagram", icon: "/svg/Size=Large, Brand=instagram.svg", color: "#E1306C" },
    { name: "Spotify", icon: "/svg/Size=Large, Brand=spotify.svg", color: "#1DB954" },
    { name: "PayPal", icon: "/svg/Size=Large, Brand=paypal.svg", color: "#00457C" },
    { name: "Amazon", icon: "/svg/Size=Large, Brand=amazon.svg", color: "#FF9900" },
    { name: "Netflix", icon: "/svg/Size=Large, Brand=netflix.svg", color: "#E50914" },
    { name: "Shopify", icon: "/svg/Size=Large, Brand=shopify.svg", color: "#7AB55C" },
    { name: "Slack", icon: "/svg/Size=Large, Brand=slack.svg", color: "#4A154B" },
    { name: "Twitter", icon: "/svg/Size=Large, Brand=twitter.svg", color: "#1DA1F2" },
    { name: "Facebook", icon: "/svg/Size=Large, Brand=facebook.svg", color: "#1877F2" },
    { name: "LinkedIn", icon: "/svg/Size=Large, Brand=linkedin.svg", color: "#0077B5" },
    { name: "Google Drive", icon: "/svg/Size=Large, Brand=google-drive.svg", color: "#34A853" },
    { name: "Google Maps", icon: "/svg/Size=Large, Brand=google-maps.svg", color: "#4285F4" },
    { name: "Dropbox", icon: "/svg/Size=Large, Brand=dropbox.svg", color: "#0061FF" },
    { name: "Trello", icon: "/svg/Size=Large, Brand=trello.svg", color: "#0079BF" },
    { name: "Notion", icon: "/svg/Size=Large, Brand=notion.svg", color: "#000000" },
    { name: "Figma", icon: "/svg/Size=Large, Brand=figma.svg", color: "#F24E1E" },
    { name: "Dribbble", icon: "/svg/Size=Large, Brand=dribbble.svg", color: "#EA4C89" },
    { name: "TikTok", icon: "/svg/Size=Large, Brand=tiktok.svg", color: "#000000" },
    { name: "Twitch", icon: "/svg/Size=Large, Brand=twitch.svg", color: "#9146FF" },
    { name: "Reddit", icon: "/svg/Size=Large, Brand=reddit.svg", color: "#FF4500" },
    { name: "Pinterest", icon: "/svg/Size=Large, Brand=pinterest.svg", color: "#E60023" },
    { name: "Snapchat", icon: "/svg/Size=Large, Brand=snapchat.svg", color: "#FFFC00" },
    { name: "SoundCloud", icon: "/svg/Size=Large, Brand=soundcloud.svg", color: "#FF5500" },
    { name: "Vimeo", icon: "/svg/Size=Large, Brand=vimeo.svg", color: "#1AB7EA" },
    { name: "Webflow", icon: "/svg/Size=Large, Brand=webflow.svg", color: "#4353FF" },
    { name: "Google Cloud", icon: "/svg/Size=Large, Brand=google-cloud.svg", color: "#4285F4" },
    { name: "Google Meet", icon: "/svg/Size=Large, Brand=google-meet.svg", color: "#00897B" },
    { name: "Google Play", icon: "/svg/Size=Large, Brand=google-play.svg", color: "#4285F4" },
    { name: "Google", icon: "/svg/Size=Large, Brand=google.svg", color: "#4285F4" },
    { name: "Apple", icon: "/svg/Size=Large, Brand=apple.svg", color: "#000000" },
    { name: "Apple Podcast", icon: "/svg/Size=Large, Brand=apple-podcast.svg", color: "#9933CC" },
    { name: "App Store", icon: "/svg/Size=Large, Brand=app-store.svg", color: "#0D96F6" },
    { name: "Discord", icon: "/svg/Size=Large, Brand=discord.svg", color: "#5865F2" },
    { name: "Font Awesome", icon: "/svg/Size=Large, Brand=font-awesome.svg", color: "#528DD7" },
    { name: "Google AdSense", icon: "/svg/Size=Large, Brand=google-adsense.svg", color: "#4285F4" },
    { name: "Klarna", icon: "/svg/Size=Large, Brand=klarna.svg", color: "#FFB3C7" },
    { name: "Medium", icon: "/svg/Size=Large, Brand=medium.svg", color: "#000000" },
    { name: "Meta", icon: "/svg/Size=Large, Brand=meta.svg", color: "#0668E1" },
    { name: "Office 365", icon: "/svg/Size=Large, Brand=office365.svg", color: "#D83B01" },
    { name: "Opera", icon: "/svg/Size=Large, Brand=opera.svg", color: "#FF1B2D" },
    { name: "Tinder", icon: "/svg/Size=Large, Brand=tinder.svg", color: "#FF6B6B" },
    { name: "Wattpad", icon: "/svg/Size=Large, Brand=watppad.svg", color: "#FF5001" },
    { name: "Xing", icon: "/svg/Size=Large, Brand=xing.svg", color: "#006567" },
    { name: "Yelp", icon: "/svg/Size=Large, Brand=yelp.svg", color: "#D32323" },
    { name: "YouTube", icon: "/svg/Size=Large, Brand=youtube.svg", color: "#FF0000" }
  ];

  // Create 4 columns with 10 icons each
  const columns = [
    allIcons.slice(0, 10),
    allIcons.slice(10, 20),
    allIcons.slice(20, 30),
    allIcons.slice(30, 40)
  ];


  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set([headingRef.current, paragraphRef.current, ctaRef.current], {
        opacity: 0,
        y: 30
      });

      gsap.set(iconsPanelRef.current, {
        opacity: 0,
        x: -50,
        scale: 0.95
      });

      // Create timeline for entrance animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse",
          onToggle: (self) => setIsVisible(self.isActive)
        }
      });

      // Animate icons panel first
      tl.to(iconsPanelRef.current, {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out"
      })
        // Then animate content
        .to(headingRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.4")
        .to(paragraphRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out"
        }, "-=0.3")
        .to(ctaRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "back.out(1.7)"
        }, "-=0.2");

      // Create infinite carousel animations for each column
      columnRefs.current.forEach((column, index) => {
        if (column) {
          const items = column.children;
          const itemHeight = 116; // 96px icon + 20px gap
          const totalHeight = itemHeight * 10; // 10 items per column

          // Different speeds for each column for visual variety
          const speeds = [25, 30, 28, 32]; // seconds per cycle
          const duration = speeds[index];

          // Set initial position
          gsap.set(column, { y: 0 });

          // Create seamless infinite loop
          gsap.to(column, {
            y: -totalHeight,
            duration: duration,
            ease: "none",
            repeat: -1,
            modifiers: {
              y: gsap.utils.unitize(y => parseFloat(y) % totalHeight)
            }
          });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-20"
      style={{
        backgroundColor: "#000000",
        fontFamily: "'Poppins', ui-sans-serif, system-ui",
        color: "#EAEAEA",
      }}
    >
      {/* Container */}
      <div
        className="mx-auto max-w-7xl grid items-center px-4"
        style={{

          gridTemplateColumns: "minmax(0, 1fr)",
          gap: "clamp(32px, 6vw, 96px)"
        }}
        data-layout="mobile"
      >
        {/* Left Panel - Icons Carousel */}
        <div
          // ref={iconsPanelRef}
          className="relative overflow-hidden"
          style={{
            borderRadius: "20px",
            background: "rgba(255,255,255,0.03)",
            padding: "clamp(16px, 4vw, 40px)",
            backdropFilter: "blur(6px)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
            minHeight: "clamp(300px, 50vh, 500px)",
            maxHeight: "500px"
          }}
        >
          {/* Grid Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(#111111 1px, transparent 1px),
                linear-gradient(90deg, #111111 1px, transparent 1px)
              `,
              backgroundSize: "20px 20px"
            }}
          />

          {/* Fade overlays for smooth edges */}
          <div
            className="absolute top-0 left-0 right-0 pointer-events-none z-20"
            style={{
              height: "80px",
              background: "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)"
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 pointer-events-none z-20"
            style={{
              height: "80px",
              background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)"
            }}
          />

          {/* 4 Column Carousel Grid */}
          <div
            className="relative z-10 grid h-full grid-cols-3 md:grid-cols-4"
            style={{
              gap: "20px"
            }}
          >
            {columns.map((columnIcons, columnIndex) => (
              <div
                key={columnIndex}
                className="relative overflow-hidden"
                style={{ height: "100%" }}
              >
                {/* Scrolling column container */}
                <div
                  ref={el => columnRefs.current[columnIndex] = el}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px"
                  }}
                >
                  {/* Render icons twice for seamless loop */}
                  {[...columnIcons, ...columnIcons].map((integration, iconIndex) => (
                    <div
                      key={`${columnIndex}-${iconIndex}`}
                      className="flex-shrink-0"
                      style={{
                        width: "96px",
                        height: "96px"
                      }}
                    >
                      <div
                        className="flex items-center justify-center"
                        style={{
                          width: "100%",
                          height: "100%",
                          backgroundColor: "#121212",
                          borderRadius: "14px",
                          borderTop: "1px solid rgba(255,255,255,0.15)",
                          filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.35))",
                          color: "#EAEAEA"
                        }}
                      >
                        {renderBrandLogo(integration.icon, integration.color)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content */}
        <div
          className="max-w-none w-full"
        >
          {/* Heading */}
          <h2
            ref={headingRef}
            className="font-bold mb-4"
            style={{
              fontSize: "clamp(22px, 4.2vw, 42px)",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.01em"
            }}
          >
            Seamlessly Connect with Your Favorite Tools
          </h2>

          {/* Paragraph */}
          <p
            ref={paragraphRef}
            className="mb-8"
            style={{
              fontSize: "clamp(14px, 1.8vw, 18px)",
              lineHeight: 1.6,
              color: "rgba(234,234,234,0.70)",
              maxWidth: "60ch"
            }}
          >
            Integrate specialized AIs and real-world services — from OpenAI, Google Calendar to Stripe or Spotify — all through one unified interface.
          </p>

          {/* CTA Button */}
          <div ref={ctaRef}>
      
              <Button
                type="button"
                variant="green"
                onClick={() => setIsModalOpen(true)}
                className="group flex items-center"
              >
                <span className="text-lg mr-2 font-medium">Book a Demo</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>

          </div>
        </div>
      </div>

      {/* Responsive Sty */}
      <style jsx>{`
        @media (min-width: 1024px) {
          [data-layout="mobile"] {
            grid-template-columns: minmax(0, 56%) minmax(0, 44%) !important;
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
      
      {/* Get in Touch Modal */}
      <GetInTouchModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
}
