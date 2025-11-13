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
        // src='https://limi-configurator-amber.vercel.app/configurator'
        className="absolute inset-0 h-full w-full border-0"
        allow="clipboard-read; clipboard-write; fullscreen; autoplay"
        loading="eager"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
