import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ImageShowcase = () => {
  return (
    <section className="relative w-full h-screen p-10">
      <div className="h-full w-full">
        <div className="relative h-full w-full overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/version2/section_2.webp" // Update this path to your actual image
              alt="Spatial AI Showcase"
              fill
              loading="eager"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          
          {/* Text Content */}
          <div className="relative z-10 flex h-full flex-col pb-[8rem] justify-end p-8 text-white">
            <div className="max-w-4xl">
              <p className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
                An Invisible System For Spatial AI
              </p>
              <p className="mb-12 text-lg  leading-relaxed md:text-2xl">
                Blending cutting-edge technology<br />
                with design seamlessly
              </p>
              <a 
                href="#complex-carousel" 
                className="inline-flex items-center justify-center rounded-md border-2 border-white px-4 py-1 text-xl font-medium text-white transition-colors hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 cursor-pointer"
              >
                Explore Our Design Series
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageShowcase;
