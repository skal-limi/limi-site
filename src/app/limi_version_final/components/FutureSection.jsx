// app/limi_version_final/components/hero/FutureSection.jsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";

const GetInTouchModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const dialogRef = useRef(null);

  // Close on ESC and restore scroll on unmount
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    // Prevent background scroll
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus the first input/button in the dialog when opened
    const toFocus = dialogRef.current?.querySelector("input, button, [tabindex]");
    toFocus?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    // TODO: send to backend endpoint here
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setIsSubmitted(false);
        onClose();
      }, 1500);
    }, 800);
  };

  if (!isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      aria-labelledby="get-in-touch-title"
      role="dialog"
      aria-modal="true"
      onMouseDown={onClose} // click backdrop to close
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer" />

      {/* Dialog */}
      <div
        ref={dialogRef}
        className="relative bg-white rounded-2xl p-6 md:p-8 max-w-md w-full shadow-xl"
        onMouseDown={(e) => e.stopPropagation()} // prevent backdrop close when clicking inside
      >
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h3 id="get-in-touch-title" className="text-2xl font-bold text-gray-900">
            Get in Touch
          </h3>
          <button
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none cursor-pointer f"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {isSubmitted ? (
          <div className="text-center py-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <span className="text-green-600 text-3xl">✓</span>
            </div>
            <p className="text-gray-700">Thank you! We&apos;ll be in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                placeholder="your@email.com"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </div>
  );

  // Render in a portal to avoid stacking/context issues
  return typeof window !== "undefined"
    ? createPortal(modalContent, document.body)
    : null;
};

const FutureSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/limiFinal/earth-horizon-new-2.jpg"
          alt="Subtle horizon view representing the future of AI"
          fill
          priority
          className="object-cover"
        />
        {/* Bottom fade overlay (no mask-image needed) */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          The future is already installing
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          We&apos;re building the future of AI — and we can&apos;t wait for you to experience it.
        </p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors cursor-pointer"
        >
          Get in Touch
        </button>
      </div>

      <GetInTouchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default FutureSection;