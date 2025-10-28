"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SupportedAppsSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const carouselRef = useRef(null);
  const column1Ref = useRef(null);
  const column2Ref = useRef(null);
  const column3Ref = useRef(null);

  // App data for the carousels
  const apps = [
    { name: "HubSpot", icon: "🧡", color: "#ff7a59" },
    { name: "WhatsApp", icon: "💬", color: "#25d366" },
    { name: "Sheets", icon: "📊", color: "#34a853" },
    { name: "Discord", icon: "🎮", color: "#5865f2" },
    { name: "Notion", icon: "📝", color: "#000000" },
    { name: "Salesforce", icon: "☁️", color: "#00a1e0" },
    { name: "YouTube", icon: "📺", color: "#ff0000" },
    { name: "Telegram", icon: "✈️", color: "#0088cc" },
    { name: "Twilio", icon: "📞", color: "#f22f46" },
    { name: "Slack", icon: "💼", color: "#4a154b" },
    { name: "Zoom", icon: "📹", color: "#2d8cff" },
    { name: "Spotify", icon: "🎵", color: "#1db954" },
    { name: "Netflix", icon: "🎬", color: "#e50914" },
    { name: "Instagram", icon: "📷", color: "#e4405f" },
    { name: "Twitter", icon: "🐦", color: "#1da1f2" },
    { name: "LinkedIn", icon: "💼", color: "#0077b5" },
    { name: "GitHub", icon: "🐙", color: "#333333" },
    { name: "Figma", icon: "🎨", color: "#f24e1e" },
    { name: "Dropbox", icon: "📦", color: "#0061ff" },
    { name: "Google Drive", icon: "💾", color: "#4285f4" },
    { name: "Trello", icon: "📋", color: "#0079bf" },
    { name: "Asana", icon: "✅", color: "#f06a6a" },
    { name: "Monday", icon: "📅", color: "#ff3d57" },
    { name: "Airtable", icon: "🗂️", color: "#fcb400" }
  ];

  // Split apps into three columns
  const column1Apps = apps.slice(0, 8);
  const column2Apps = apps.slice(8, 16);
  const column3Apps = apps.slice(16, 24);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(headingRef.current, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate subtext
      gsap.fromTo(subtextRef.current, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate carousel container
      gsap.fromTo(carouselRef.current, 
        { opacity: 0, y: 60, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 1,
          delay: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Infinite vertical scrolling animations for each column
      // Column 1 - moves up
      gsap.to(column1Ref.current, {
        y: "-100%",
        duration: 20,
        ease: "none",
        repeat: -1
      });

      // Column 2 - moves up (different speed)
      gsap.to(column2Ref.current, {
        y: "-100%",
        duration: 25,
        ease: "none",
        repeat: -1
      });

      // Column 3 - moves up (different speed)
      gsap.to(column3Ref.current, {
        y: "-100%",
        duration: 18,
        ease: "none",
        repeat: -1
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const AppCard = ({ app }) => (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 mb-4 flex flex-col items-center justify-center min-h-[120px] hover:bg-gray-700/50 transition-colors duration-300">
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
        style={{ backgroundColor: app.color }}
      >
        {app.icon}
      </div>
      <span className="text-white text-sm font-medium text-center">{app.name}</span>
    </div>
  );

  const CarouselColumn = ({ apps, ref }) => (
    <div className="relative h-[600px] overflow-hidden">
      <div ref={ref} className="flex flex-col">
        {/* First set of apps */}
        {apps.map((app, index) => (
          <AppCard key={`first-${index}`} app={app} />
        ))}
        {/* Duplicate set for seamless loop */}
        {apps.map((app, index) => (
          <AppCard key={`second-${index}`} app={app} />
        ))}
      </div>
    </div>
  );

  return (
    <section 
      id="supported-apps"
      ref={sectionRef}
      className="relative min-h-screen bg-black text-white px-4 py-16 md:px-8 md:py-20 lg:px-32 lg:py-24 flex items-center"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Header Content */}
        <div className="text-center mb-16">
          <h2 
            ref={headingRef}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white"
            style={{ fontFamily: "var(--font-amenti), serif" }}
          >
            50+ Supported Apps
          </h2>
          
          <p 
            ref={subtextRef}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif" }}
          >
            LIMI seamlessly integrates with your favorite apps and services, creating a unified ecosystem that adapts to your workflow and enhances your digital experience.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          ref={carouselRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {/* Column 1 */}
          <CarouselColumn apps={column1Apps} ref={column1Ref} />
          
          {/* Column 2 */}
          <CarouselColumn apps={column2Apps} ref={column2Ref} />
          
          {/* Column 3 */}
          <CarouselColumn apps={column3Apps} ref={column3Ref} />
        </div>
      </div>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black opacity-50" />
    </section>
  );
}
