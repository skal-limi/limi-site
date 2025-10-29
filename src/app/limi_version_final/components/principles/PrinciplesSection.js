"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Design tokens with mobile responsiveness
const tokens = {
  colors: {
    textOnImage: "#FFFFFF",
    mutedOnImage: "rgba(255,255,255,0.82)",
    overlayTop: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.6) 35%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,0.8) 100%)",
    divider: "rgba(255,255,255,0.18)",
    cardBorder: "rgba(0,0,0,0.08)",
    bg: "#0B0B0B"
  },
  typography: {
    fontFamily: "Poppins, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    headingFontFamily: "var(--font-amenti), serif",
    letter: { 
      size: "clamp(1.5rem, 8vw, 3rem)", 
      weight: 700, 
      lineHeight: 1, 
      tracking: "0.08em" 
    },
    word: { 
      size: "clamp(0.75rem, 3vw, 1.1rem)", 
      weight: 600, 
      lineHeight: 1.3, 
      tracking: "0.06em" 
    },
    title: { 
      size: "clamp(1rem, 4vw, 1.4rem)", 
      weight: 600, 
      lineHeight: 1.25 
    },
    body: { 
      size: "clamp(0.85rem, 2.5vw, 0.95rem)", 
      weight: 400, 
      lineHeight: 1.6 
    }
  },
  layout: {
    gridGap: "clamp(0.75rem, 3vw, 1.25rem)",
    cardHeight: "clamp(400px, 60vh, 640px)",
    cardRadius: "clamp(8px, 2vw, 12px)",
    contentPad: "clamp(1rem, 3vw, 1.25rem)"
  },
  icon: {
    size: "clamp(32px, 8vw, 42px)",
    stroke: "#FFFFFF",
    strokeWidth: 2
  },
  ui: {
    columnsDesktop: 4,
    columnsTablet: 2,
    columnsMobile: 1
  }
};

// Card data
const principlesData = {
  principlesRow: {
    heading: null,
    cards: [
      {
        key: "learn",
        image: "/limiFinal/img1.jpg",
        alt: "Ceiling hub with light and data mapping",
        letter: "L",
        word: "LEARN",
        arrow: "down",
        title: "Learn the space",
        body: "Every LIMI Hub continuously studies its environment light, sound, temperature, and movement. By learning spatial patterns, it adapts seamlessly to human rhythm."
      },
      {
        key: "interpret",
        image: "/limiFinal/img2.jpg",
        alt: "AI interpreting environmental signals",
        letter: "I",
        word: "INTERPRET",
        arrow: "up",
        title: "Interpret context",
        body: "The system doesn't just detect it interprets. LIMI transforms raw sensor data into awareness, recognizing intent and mood. This enables intuitive responses that feel natural."
      },
      {
        key: "modulate",
        image: "/limiFinal/img3.jpg",
        alt: "Adaptive ambient lighting modulation",
        letter: "M",
        word: "MODULATE",
        arrow: "right",
        title: "Modulate intelligently",
        body: "From lighting tone to sound and temperature, LIMI modulates every environmental element intelligently. It shapes the atmosphere with precision creating comfort and focus."
      },
      {
        key: "integrate",
        image: "/limiFinal/img4.jpg",
        alt: "Seamless ceiling hub integrated into architecture",
        letter: "I",
        word: "INTEGRATE",
        arrow: "left",
        title: "Integrate seamlessly",
        body: "LIMI isn't an accessory it's architecture. It integrates into ceilings and walls as a natural extension of the space. The system brings intelligence without intrusion, blending seamlessly into your environment."
      }
    ]
  }
};

// Arrow icons
const ArrowIcon = ({ direction, size, stroke, strokeWidth }) => {
  const icons = {
    up: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M12 19V5M5 12l7-7 7 7" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    down: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M12 5v14M19 12l-7 7-7-7" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    right: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M5 12h14M12 5l7 7-7 7" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    left: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M19 12H5M12 19l-7-7 7-7" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  };
  
  return icons[direction] || icons.right;
};

// Individual card component
const PrincipleCard = ({ card, index }) => {
  const cardId = `principle-${card.key}`;
  const titleId = `${cardId}-title`;
  const cardRef = useRef(null);
  const letterRef = useRef(null);
  const wordRef = useRef(null);
  const arrowRef = useRef(null);
  const titleRefInner = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      // Card entrance animation
      gsap.fromTo(card,
        {
          opacity: 0,
          y: 80,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 60%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animate letter
      if (letterRef.current) {
        gsap.fromTo(letterRef.current,
          { opacity: 0, y: -30, scale: 0.8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }

      // Animate word
      if (wordRef.current) {
        gsap.fromTo(wordRef.current,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }

      // Animate arrow
      if (arrowRef.current) {
        gsap.fromTo(arrowRef.current,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: 0.6,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }

      // Animate title
      if (titleRefInner.current) {
        gsap.fromTo(titleRefInner.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }

      // Animate body
      if (bodyRef.current) {
        gsap.fromTo(bodyRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <article 
      ref={cardRef}
      className="principle-card"
      aria-labelledby={titleId}
      style={{
        position: 'relative',
        height: tokens.layout.cardHeight,
        borderRadius: tokens.layout.cardRadius,
        overflow: 'hidden',
        border: `1px solid ${tokens.colors.cardBorder}`,
        fontFamily: tokens.typography.fontFamily
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${card.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#1a1a1a' // Fallback color if image doesn't load
        }}
        role="img"
        aria-label={card.alt}
        onError={(e) => {
          // Fallback if image fails to load
          e.target.style.backgroundImage = 'none';
          e.target.style.backgroundColor = '#1a1a1a';
        }}
      />
      
      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: tokens.colors.overlayTop
        }}
      />
      
      {/* Top Content (Letter, Word, Arrow) */}
      <div
        style={{
          position: 'absolute',
          top: 'clamp(5rem, 4vw, 2rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'clamp(0.5rem, 2vw, 0.75rem)',
          zIndex: 2,
          textAlign: 'center',
          width: '90%'
        }}
      >
        {/* Letter */}
        <div
          ref={letterRef}
          style={{
            fontSize: tokens.typography.letter.size,
            fontWeight: tokens.typography.letter.weight,
            lineHeight: tokens.typography.letter.lineHeight,
            letterSpacing: tokens.typography.letter.tracking,
            color: tokens.colors.textOnImage,
            textAlign: 'center',
            fontFamily: tokens.typography.headingFontFamily
          }}
        >
          {card.letter}
        </div>
        
        {/* Word */}
        <div
          ref={wordRef}
          style={{
            fontSize: tokens.typography.word.size,
            fontWeight: tokens.typography.word.weight,
            lineHeight: tokens.typography.word.lineHeight,
            letterSpacing: tokens.typography.word.tracking,
            color: tokens.colors.textOnImage,
            textAlign: 'center',
            fontFamily: tokens.typography.headingFontFamily
          }}
        >
          {card.word}
        </div>
        
        {/* Arrow */}
        <div ref={arrowRef} style={{ marginTop: '0.5rem' }}>
          <ArrowIcon 
            direction={card.arrow}
            size={tokens.icon.size}
            stroke={tokens.icon.stroke}
            strokeWidth={tokens.icon.strokeWidth}
          />
        </div>
      </div>
      
      {/* Bottom Content */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: tokens.layout.contentPad,
          zIndex: 2,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.3))'
        }}
      >
        {/* Title */}
        <h3
          ref={titleRefInner}
          id={titleId}
          style={{
            fontSize: tokens.typography.title.size,
            fontWeight: tokens.typography.title.weight,
            lineHeight: tokens.typography.title.lineHeight,
            color: tokens.colors.textOnImage,
            margin: '0 0 0.5rem 0',
            textAlign: 'center',
            fontFamily: tokens.typography.headingFontFamily
          }}
        >
          {card.title}
        </h3>
        
        {/* Body */}
        <p
          ref={bodyRef}
          style={{
            fontSize: tokens.typography.body.size,
            fontWeight: tokens.typography.body.weight,
            lineHeight: tokens.typography.body.lineHeight,
            color: tokens.colors.mutedOnImage,
            margin: 0
          }}
        >
          {card.body}
        </p>
      </div>
    </article>
  );
};

// Main component
const PrinciplesSection = () => {
  return (
    <section 
      aria-label="Principles"
      className="pb-20 pt-24"
      style={{
        backgroundColor: tokens.colors.bg,
        fontFamily: tokens.typography.fontFamily
      }}
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div
          className="principles-grid"
          style={{
            display: 'grid',
            gap: tokens.layout.gridGap,
          maxWidth: 'min(90rem, 100vw - 2rem)',
          margin: '0 auto',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))'
        }}
      >
        {principlesData.principlesRow.cards.map((card, index) => (
          <PrincipleCard key={card.key} card={card} index={index} />
        ))}
      </div>
      
      <style jsx>{`
        .principles-grid {
          display: grid;
          gap: ${tokens.layout.gridGap};
        }
        
        /* Desktop: 4 columns */
        @media (min-width: 1200px) {
          .principles-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        /* Tablet: 2 columns */
        @media (min-width: 768px) and (max-width: 1199px) {
          .principles-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        /* Mobile: 1 column */
        @media (max-width: 767px) {
          .principles-grid {
            grid-template-columns: 1fr;
            gap: clamp(1rem, 4vw, 1.5rem);
          }
        }
        
        /* Extra small mobile */
        @media (max-width: 480px) {
          .principles-grid {
            gap: 1rem;
          }
        }
        
        :global(.principle-card) {
          transition: transform 0.3s ease, opacity 0.6s ease-out;
          width: 100%;
          max-width: 100%;
        }
        
        :global(.principle-card):hover {
          transform: translateY(-2px);
        }
      `}</style>
      </div>
    </section>
  );
};

export default PrinciplesSection;
