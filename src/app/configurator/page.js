import Image from 'next/image';
import Link from 'next/link';
import { AiFillHome } from 'react-icons/ai';

export default function ConfiguratorPage() {
  return (
    <div style={{ height: '100vh', width: '100vw', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
      {/* Header with Logo and Back Button */}
      <header style={{
        backgroundColor: '#232B2B',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        borderBottom: '1px solid #333',
        zIndex: 1000
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <Image 
            src="/logo/logo-white.svg" 
            alt="LIMI Logo" 
            width={200} 
            height={80} 
            style={{ filter: 'none' }}
          />
        </Link>
        <Link 
          href="https://limiai.co" 
          style={{
            position: 'absolute',
            right: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            color: 'white',
            textDecoration: 'none',
            transition: 'transform 0.2s',
            ':hover': {
              transform: 'scale(1.1)'
            }
          }}
        >
          <AiFillHome size={24} />
        </Link>
      </header>
      
      {/* Configurator Iframe */}
      <div style={{ flex: 1, position: 'relative' }}>
        <iframe
          src="https://limiai-dev-configurator.vercel.app/configurator"
          style={{
            border: 'none',
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0
          }}
          allow="clipboard-read; clipboard-write; fullscreen; autoplay"
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
