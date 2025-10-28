"use client";

import React, { useState, useEffect } from "react";

export default function FeaturesCarousel() {
 const sensors = [
  {
    key: "camera",
    title: "Camera",
    image: "/limi_assets/sens1.png",
    blurb:
      "A high-fidelity visual sensor designed to understand presence, composition, and movement within your space. It enables your environment to perceive activity with cinematic clarity, ensuring every interaction feels natural and intuitive.",
    blurb2:
      "All processing happens on-device, preserving complete privacy while enabling real-time recognition and adaptive scene awareness.",
    cta: "Book a Demo"
  },
  {
    key: "motion",
    title: "Motion",
    image: "/limi_assets/sens2.png",
    blurb:
      "An ultra-responsive motion sensor that detects even the subtlest shifts in movement. It powers seamless automations, from light activation to energy-optimized comfort, making your environment come alive with intent and precision.",
    blurb2:
      "Intelligent thresholds adapt dynamically to reduce false triggers and maintain consistent responsiveness across varying conditions.",
    cta: "Book a Demo"
  },
  {
    key: "temperature",
    title: "Temperature Control",
    image: "/limi_assets/sens3.png",
    blurb:
      "Precision environmental sensing for temperature, humidity, and airflow ensures perfectly balanced spaces. It continuously monitors conditions and adjusts in real time to create an atmosphere that feels naturally comfortable.",
    blurb2:
      "Predictive algorithms optimize HVAC cycles, reducing energy waste while maintaining stable, human-centric environments.",
    cta: "Book a Demo"
  },
  {
    key: "speaker",
    title: "Speaker",
    image: "/limi_assets/sens4.png",
    blurb:
      "A wide-range audio module engineered for crystal-clear sound across alerts, ambience, and interactive voice feedback. It bridges communication between you and your environment through tone, emotion, and clarity.",
    blurb2:
      "Adaptive acoustic tuning automatically balances output based on room geometry and background noise for immersive, refined audio.",
    cta: "Book a Demo"
  }
];


  const [currentIndex, setCurrentIndex] = useState(0); // Start from first sensor
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Preload all images when component mounts
  useEffect(() => {
    const imagePromises = sensors.map((sensor) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = reject;
        img.src = sensor.image;
      });
    });

    Promise.all(imagePromises)
      .then(() => {
        setImagesLoaded(true);
      })
      .catch((error) => {
        console.warn('Some images failed to preload:', error);
        setImagesLoaded(true); // Still set to true to show the component
      });
  }, []);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < sensors.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const isFirstItem = currentIndex === 0;
  const isLastItem = currentIndex === sensors.length - 1;
  const currentSensor = sensors[currentIndex];

  return (
    <section 
      className="w-full min-h-[80vh] sm:min-h-[85vh] md:min-h-screen flex items-center px-4 py-8 md:px-8 md:py-12 lg:px-32 lg:py-16"
      style={{
        backgroundColor: "#ffffff"
      }}
    >
      {/* Content Container */}
      <div 
        className="w-full max-w-7xl mx-auto"
      >
        {/* Section Heading */}
        <h2 
          className="text-center mb-12"
          style={{
            fontFamily: "var(--font-amenti), 'Amenti', serif",
            fontSize: "clamp(1.8rem, 3.8vw, 3rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
            color: "#1f2937"
          }}
        >
          Powerful Features Available
        </h2>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          
          {/* Left Panel - Image with Navigation Arrows */}
          <div className="relative flex items-center justify-center">
            
            {/* Previous Arrow */}
            <button
              onClick={handlePrevious}
              disabled={isFirstItem}
              aria-disabled={isFirstItem}
              aria-label="Previous feature"
              className={`absolute left-0 z-10 flex items-center justify-center transition-all duration-200 ${
                isFirstItem ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2'
              }`}
              style={{
                width: "clamp(40px, 10vw, 48px)",
                height: "clamp(40px, 10vw, 48px)",
                borderRadius: "50%",
                backgroundColor: isFirstItem ? "#4A6F5D66" : "#54BA73",
                boxShadow: isFirstItem ? "none" : "0 4px 12px rgba(0,0,0,0.08)",
                minHeight: "44px", // Touch target minimum
                minWidth: "44px"
              }}
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#ffffff" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <polyline points="15,18 9,12 15,6"></polyline>
              </svg>
            </button>

            {/* Sensor Image */}
            <div className="flex-1 max-w-md mx-8 sm:mx-10 md:mx-12 relative">
              {!imagesLoaded && (
                <div 
                  className="w-full flex items-center justify-center"
                  style={{
                    minHeight: "300px",
                    backgroundColor: "#f3f4f6",
                    borderRadius: "8px"
                  }}
                >
                  <div className="text-gray-500">Loading images...</div>
                </div>
              )}
              
              {/* Preload all images (hidden) */}
              {sensors.map((sensor, index) => (
                <img 
                  key={sensor.key}
                  src={sensor.image}
                  alt={`${sensor.title} sensor`}
                  className="w-full h-auto"
                  style={{
                    objectFit: "contain",
                    maxHeight: "400px",
                    display: index === currentIndex && imagesLoaded ? "block" : "none"
                  }}
                  onError={(e) => {
                    e.target.style.minHeight = "300px";
                    e.target.style.display = "flex";
                    e.target.style.alignItems = "center";
                    e.target.style.justifyContent = "center";
                    e.target.alt = "Sensor image placeholder";
                  }}
                />
              ))}
            </div>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              disabled={isLastItem}
              aria-disabled={isLastItem}
              aria-label="Next feature"
              className={`absolute right-0 z-10 flex items-center justify-center transition-all duration-200 ${
                isLastItem ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2'
              }`}
              style={{
                width: "clamp(40px, 10vw, 48px)",
                height: "clamp(40px, 10vw, 48px)",
                borderRadius: "50%",
                backgroundColor: isLastItem ? "#4A6F5D66" : "#54BA73",
                boxShadow: isLastItem ? "none" : "0 4px 12px rgba(0,0,0,0.08)",
                minHeight: "44px", // Touch target minimum
                minWidth: "44px"
              }}
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#ffffff" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <polyline points="9,18 15,12 9,6"></polyline>
              </svg>
            </button>
          </div>

          {/* Right Panel - Content Card */}
          <div 
            className="p-4 sm:p-6 lg:p-8 flex flex-col"
            style={{
              backgroundColor: "#EFE9E1",
              borderRadius: "clamp(6px, 1.5vw, 8px)",
              boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
              minHeight: "clamp(350px, 50vh, 400px)",
              height: "auto"
            }}
          >
            <h3 
              className="mb-4"
              style={{
                fontFamily: "var(--font-amenti), serif",
                fontSize: "clamp(1.5rem, 2.8vw, 2.25rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                color: "#1f2937"
              }}
            >
              {currentSensor.title}
            </h3>

          {/* Content Area - Flexible */}
          <div className="flex-grow">
            {/* First Paragraph */}
            <p 
              className="mb-3 sm:mb-4"
              style={{
                fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
                fontWeight: 400,
                lineHeight: "clamp(1.6, 1.7, 1.8)",
                color: "#4b5563"
              }}
            >
              {currentSensor.blurb}
            </p>

            {/* Second Paragraph */}
            <p 
              className="mb-4 sm:mb-6"
              style={{
                fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
                fontWeight: 400,
                lineHeight: "clamp(1.6, 1.7, 1.8)",
                color: "#4b5563"
              }}
            >
              {currentSensor.blurb2}
            </p>
          </div>

          {/* CTA Button - Always at bottom */}
          <button 
            className="transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            style={{
              fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
              backgroundColor: "#54BA73",
              color: "#ffffff",
              padding: "clamp(10px, 2.5vw, 12px) clamp(20px, 4vw, 24px)",
              borderRadius: "clamp(6px, 1.5vw, 8px)",
              border: "none",
              fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              minHeight: "44px", // Touch target minimum
              width: "100%",
              maxWidth: "200px"
            }}
          >
            {currentSensor.cta}
          </button>
        </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          .transition-all {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
