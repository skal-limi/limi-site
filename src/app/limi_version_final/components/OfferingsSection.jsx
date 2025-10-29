// app/limi_version_final/components/OfferingsSection.jsx
import Image from 'next/image';

const OfferingsSection = () => {
  const topCards = [
    {
      id: 1,
      title: 'Light Module',
      description: 'Adaptive lighting and ambience.',
      image: '/sensors/sens2.png'
    },
    {
      id: 2,
      title: 'Sense Module',
      description: 'Spatial awareness and environmental analytics.',
      image: '/sensors/sens3.png'
    },
    {
      id: 3,
      title: 'Interact Module',
      description: 'Voice and conversational AI interface.',
      image: '/sensors/sens4.png'
    },
    {
      id: 4,
      title: 'Vision Module',
      description: 'Contextual visual understanding, privacy-aware.',
      image: '/sensors/sens1.png'
    }
  ];

  const bottomCards = [
    {
      id: 1,
      title: 'Ball System',
      description: 'Compact architectural node.',
      image: '/engines/engine-ball.jpg'
    },
    {
      id: 2,
      title: 'Bar System',
      description: 'Linear form factor for broad coverage.',
      image: '/base-images/base-bar.png'
    },
    {
      id: 3,
      title: 'Universal Base',
      description: 'Plug-and-play socket for any module.',
      image: '/base-images/base-universal-new.png'
    },
    {
      id: 4,
      title: 'Chandelier',
      description: 'Portable surface-level intelligence.',
      image: '/engines/engine-chandelier.jpg'
    }
  ];

  return (
    <section className="w-full py-20 bg-black text-white relative overflow-visible">
      {/* Gradient Background */}
      <div 
        className="absolute top-[-200px] left-0 w-full h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.1) 0%, rgba(0, 0, 0, 0) 70%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 z-10 pt-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
          Current Offering
        </h2>
        <p className='text-2xl font-bold mb-4'>Today, you can install</p>
        {/* Top Row - Simple Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

          {topCards.map((card) => (
            <div key={card.id} className="bg-[#121212] rounded-xl overflow-hidden">
              <div className="relative h-[300px] ">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-6 text-white border-t border-gray-800">
                <h3 className="text-xl text-white font-bold mb-2">{card.title}</h3>
                <p className="text-gray-300 ">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
        <p className='text-2xl font-bold mb-4'>Available Base Systems</p>

        {/* Bottom Row - Cards with Frosted Glass Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bottomCards.map((card) => (
            <div key={card.id} className="relative h-[500px] rounded-xl overflow-hidden  group">
              <div className="absolute h-[500px] inset-0">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-black/40 backdrop-blur-sm h-[120px] flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2 text-white">{card.title}</h3>
                <p className="text-gray-200">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferingsSection;