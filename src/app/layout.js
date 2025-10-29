import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "aos/dist/aos.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LIMI AI - The Ambient AI Infrastructure for Your Space",
  description: "LIMI AI embeds a conversation-first intelligence across your ceiling, walls, floors, and tables — invisible by design, intelligent by nature.",
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#ffffff',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LIMI AI',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/limi-logo.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
      { url: '/limi-logo-black.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: light)' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth light" style={{ colorScheme: 'light' }}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://limiai.co/" />
        <meta property="og:title" content="LIMI AI - The Ambient AI Infrastructure for Your Space" />
        <meta property="og:description" content="LIMI AI embeds a conversation-first intelligence across your ceiling, walls, floors, and tables — invisible by design, intelligent by nature." />
        <meta property="og:image" content="https://limiai.co/limi-logo.png" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://limiai.co/" />
        <meta property="twitter:title" content="LIMI AI - The Ambient AI Infrastructure for Your Space" />
        <meta property="twitter:description" content="LIMI AI embeds a conversation-first intelligence across your ceiling, walls, floors, and tables — invisible by design, intelligent by nature." />
        <meta property="twitter:image" content="https://limiai.co/limi-logo.png" />
        
        {/* Favicon for social media */}
        <link rel="icon" type="image/png" href="/limi-logo.png" />
        <script dangerouslySetInnerHTML={{
          __html: `
            // Wait for DOM to be fully loaded
            document.addEventListener('DOMContentLoaded', function() {
              function updateFavicon(isDark) {
                try {
                  // Try to find existing favicon link
                  let favicon = document.querySelector('link[rel*="icon"]');
                  
                  // If no favicon exists, create one
                  if (!favicon) {
                    favicon = document.createElement('link');
                    favicon.rel = 'icon';
                    document.head.appendChild(favicon);
                  }
                  
                  // Add version parameter to prevent caching issues
                  const version = 'v1'; // Update this version number when favicon changes
                  const faviconPath = isDark ? '/limi-logo.svg' : '/limi-logo-black.svg';
                  
                  // Update favicon with version parameter
                  favicon.href = faviconPath + '?v=' + version;
                  favicon.type = 'image/svg+xml';
                  
                  // Also update apple touch icon if it exists
                  const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
                  if (appleIcon) {
                    appleIcon.href = faviconPath + '?v=' + version;
                  }
                } catch (error) {
                  console.error('Error updating favicon:', error);
                }
              }

              function applyTheme(theme) {
                const isDark = theme === 'dark' || 
                  (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
                
                // Update document classes and color scheme
                document.documentElement.classList.toggle('dark', isDark);
                document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
                
                // Update favicon
                updateFavicon(isDark);
                
                return isDark;
              }

              // Initial theme setup
              const savedTheme = localStorage.getItem('theme');
              applyTheme(savedTheme);

              // Listen for system theme changes
              const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
              function handleSystemThemeChange(e) {
                if (!localStorage.getItem('theme')) {
                  applyTheme(e.matches ? 'dark' : 'light');
                }
              }
              
              mediaQuery.addEventListener('change', handleSystemThemeChange);
              
              // Listen for storage changes (in case theme is changed in another tab)
              window.addEventListener('storage', (e) => {
                if (e.key === 'theme') {
                  applyTheme(e.newValue);
                }
              });
              
              // Cleanup
              return () => {
                mediaQuery.removeEventListener('change', handleSystemThemeChange);
              };
            });
          `,
        }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-200`}
      >
        {children}
      </body>
    </html>
  );
}
