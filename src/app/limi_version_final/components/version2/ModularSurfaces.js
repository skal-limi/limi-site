import React from 'react';
import Image from 'next/image';

const surfaces = [
  {
    name: 'Ceiling',
    image: '/light-images/light-ceiling.webP', // Update with your image path
  },
  {
    name: 'Floor',
    image: '/light-images/light-floor.webp', // Update with your image path
  },
  {
    name: 'Wall',
    image: '/light-images/light-wall.webP', // Update with your image path
  },
  {
    name: 'Table',
    image: '/light-images/light-table.webP', // Update with your image path
  },
];

const ModularSurfaces = () => {
  return (
    <section className="w-full min-h-screen bg-white py-16 md:py-24 flex items-center justify-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-8">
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
                      loading="eager"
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
            <div className="max-w-lg">
              <div className="relative pb-8 mb-4">
                <p className=" text-3xl font-medium leading-tight tracking-tight text-black md:text-4xl lg:text-5xl">
                  Modular Intelligent for Every Surface
                </p>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-200"></div>
              </div>
              <p className="mb-8 text-lg font-medium  text-gray-600 md:text-2xl">
                The same modules power every surface - Ceiling, Wall, Floor, and Table - connected through the universal port system. 
              </p>
            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModularSurfaces;
