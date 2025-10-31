import Image from 'next/image';
import Link from 'next/link';

export default function ConfiguratorPage() {
  return (
    <div style={{ height: '100vh', width: '100vw', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
      {/* Header with Logo and Back Button */}
      <header style={{
        backgroundColor: '#232B2B',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #333',
        zIndex: 1000
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <Image 
            src="/logo.svg" 
            alt="LIMI Logo" 
            width={140} 
            height={56} 
            style={{ filter: 'none' }}
          />
        </Link>
        <Link 
          href="https://limiai.co" 
          style={{
            backgroundColor: '#50C878',
            color: 'white',
            padding: '0.5rem 1.5rem',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: '500',
            transition: 'background-color 0.2s',
            ':hover': {
              backgroundColor: '#3CB371'
            }
          }}
        >
          Back to LIMI
        </Link>
      </header>
      
      {/* Configurator Iframe */}
      <div style={{ flex: 1, position: 'relative' }}>
        <iframe
          src="https://limi-configurator-amber.vercel.app/configurator"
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
