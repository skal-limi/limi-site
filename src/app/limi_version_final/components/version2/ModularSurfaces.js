import React from 'react';
import Image from 'next/image';

const surfaces = [
  {
    name: 'Ceiling',
    image: '/images/ceiling.jpg', // Update with your image path
  },
  {
    name: 'Floor',
    image: '/images/floor.jpg', // Update with your image path
  },
  {
    name: 'Wall',
    image: '/images/wall.jpg', // Update with your image path
  },
  {
    name: 'Table',
    image: '/images/table.jpg', // Update with your image path
  },
];

const ModularSurfaces = () => {
  return (
    <section className="w-full min-h-screen bg-white py-16 md:py-24 flex items-center justify-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-16">
          {/* Left Side - Surface Cards */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              {surfaces.map((surface, index) => (
                <div 
                  key={index}
                  className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-100 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={surface.image}
                      alt={`${surface.name} surface`}
                      fill
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20" />
                  </div>
                  <div className="relative z-10 flex h-full items-end p-4">
                    <h3 className="text-xl font-bold text-white drop-shadow-lg">
                      {surface.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Side - Content */}
          <div className="flex w-full flex-col justify-center lg:w-1/2">
            <div className="max-w-md">
              <div className="relative pb-8 mb-8">
                <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-black md:text-4xl lg:text-5xl">
                  Modular Intelligent for Every Surface
                </h2>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-200"></div>
              </div>
              <p className="mb-8 text-lg leading-relaxed text-gray-600 md:text-xl">
                The same modules power every surface - ceiling, wall, floor, and table - connected through the universal port system. A seamless, integrated solution for all your spatial needs.
              </p>
            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModularSurfaces;
