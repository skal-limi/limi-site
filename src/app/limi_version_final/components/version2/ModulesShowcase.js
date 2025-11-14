import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ModulesShowcase = () => {
  return (
    <section className="w-full min-h-[calc(100vh-80px)] flex items-center justify-center bg-white py-12 md:py-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-8">
          {/* Image Section - Left Side - Slightly larger */}
          <div className="w-full lg:w-[60%]">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-gray-100">
              <Image
                src="/version2/section_3.webp" // Update this path to your actual image
                alt="Adaptive System Modules"
                fill
                loading="eager"
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          
          {/* Content Section - Right Side - Slightly smaller */}
          <div className="flex w-full flex-col justify-center lg:w-[40%]">
            <div className="max-w-md">
              <p className="mb-12 mt-8 text-3xl font-medium leading-tight tracking-tight text-black md:text-4xl lg:text-5xl">
                <span className="text-[#98cca5]">One</span> install.<br />
                <span className="text-[#98cca5]">Infinite</span> possibilities
              </p>
              <p className="mb-14 text-lg font-normal text-[#A4A5A6] md:text-3xl">
                An adaptive system according to your evolving needs
              </p>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('plug-play-section');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="inline-flex items-center justify-center rounded-md border-2 border-transparent bg-[#6B6C70] px-4 py-2 text-base font-medium text-white transition-colors hover:border-[#6B6C70] hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-offset-2 md:text-lg"
              >
                Explore our modules
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModulesShowcase;
