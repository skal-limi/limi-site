'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AiFillHome } from 'react-icons/ai';

export default function ConfiguratorPage() {
  return (
    // Use 100svh to match visible height on mobile (no initial scroll needed)
    <div className="relative h-[100svh] w-full m-0 p-0 overflow-hidden">
      {/* Configurator Iframe */}
      <iframe
        src="https://limiai-dev-configurator.vercel.app/configurator"
        className="absolute inset-0 h-full w-full border-0"
        allow="clipboard-read; clipboard-write; fullscreen; autoplay"
        loading="eager"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Header Overlay */}
      <header
        className="
          fixed top-0 left-0 right-0 z-[1000]
          flex items-center justify-center
          border-b border-[#333]
          bg-[rgb(35,43,43)]
          px-8 py-4
        "
      >
        <Link
          href="/"
          className="flex items-center no-underline"
        >
          <Image
            src="/logo/logo-white.svg"
            alt="LIMI Logo"
            width={200}
            height={80}
            className="filter-none"
            priority
          />
        </Link>

        <Link
          href="https://limiai.co"
          className="
            absolute right-8
            flex h-10 w-10 items-center justify-center
            text-white no-underline
            transition-transform duration-200
            hover:scale-110
          "
        >
          <AiFillHome className="h-6 w-6" />
        </Link>
      </header>
    </div>
  );
}
