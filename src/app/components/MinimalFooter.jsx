"use client";

import Image from "next/image";
import Link from "next/link";

export default function MinimalFooter() {
  return (
    <footer className="bg-black border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/limi-logo-white.svg"
              alt="LIMI"
              width={72}
              height={24}
              className="w-16 h-auto opacity-60 hover:opacity-100 transition-opacity"
            />
          </Link>

          {/* Links */}
          <div className="flex items-center gap-8">
            <Link
              href="/technology"
              className="text-xs text-white/40 hover:text-white/80 transition-colors tracking-wide"
            >
              Technology
            </Link>
            <Link
              href="/about"
              className="text-xs text-white/40 hover:text-white/80 transition-colors tracking-wide"
            >
              About
            </Link>
            <Link
              href="/partners"
              className="text-xs text-white/40 hover:text-white/80 transition-colors tracking-wide"
            >
              Partners
            </Link>
            <Link
              href="/contact"
              className="text-xs text-white/40 hover:text-white/80 transition-colors tracking-wide"
            >
              Contact
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} LIMI. All rights reserved.
          </p>
        </div>

        {/* Tagline */}
        <div className="mt-8 text-center">
          <p className="text-[11px] text-white/15 tracking-[0.2em] uppercase">
            Invisible by design. Controlled by you.
          </p>
        </div>
      </div>
    </footer>
  );
}
