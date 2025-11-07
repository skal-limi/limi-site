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
              src="/images/showcase-bg.jpg" // Update this path to your actual image
              alt="Spatial AI Showcase"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          
          {/* Text Content */}
          <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white md:p-12 lg:p-16">
            <div className="max-w-2xl">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
                An Invisible System For Spatial AI
              </h2>
              <p className="mb-8 text-lg leading-relaxed md:text-xl">
                Blending cutting-edge technology<br />
                with design seamlessly
              </p>
              <Link 
                href="/design-series" 
                className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
              >
                Explore Our Design Series
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageShowcase;
