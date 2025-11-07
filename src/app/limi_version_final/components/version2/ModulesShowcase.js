import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ModulesShowcase = () => {
  return (
    <section className="w-full min-h-[calc(100vh-80px)] flex items-center justify-center bg-white py-12 md:py-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-16">
          {/* Image Section - Left Side - Slightly larger */}
          <div className="w-full lg:w-[60%]">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-100">
              <Image
                src="/images/modules-showcase.jpg" // Update this path to your actual image
                alt="Adaptive System Modules"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
          
          {/* Content Section - Right Side - Slightly smaller */}
          <div className="flex w-full flex-col justify-center lg:w-[40%]">
            <div className="max-w-md">
              <p className="mb-6 text-3xl font-medium leading-tight tracking-tight text-black md:text-4xl lg:text-5xl">
                <span className="text-[#98cca5]">One</span> install,<br />
                <span className="text-[#98cca5]">infinite</span> possibilities
              </p>
              <p className="mb-8 text-lg leading-relaxed text-black md:text-3xl">
                An adaptive system according to your evolving needs
              </p>
              <Link
                href="/modules"
                className="inline-flex items-center justify-center rounded-md bg-[#6B6C70] px-4 py-2 text-base font-medium text-white transition-colors hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 md:text-lg"
              >
                Explore our modules
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModulesShowcase;
