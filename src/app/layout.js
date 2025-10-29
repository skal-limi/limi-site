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
        <meta property="og:url" content="https://limi-ai.vercel.app/" />
        <meta property="og:title" content="LIMI AI - The Ambient AI Infrastructure for Your Space" />
        <meta property="og:description" content="LIMI AI embeds a conversation-first intelligence across your ceiling, walls, floors, and tables — invisible by design, intelligent by nature." />
        <meta property="og:image" content="https://limi-ai.vercel.app/limi-logo.png" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://limi-ai.vercel.app/" />
        <meta property="twitter:title" content="LIMI AI - The Ambient AI Infrastructure for Your Space" />
        <meta property="twitter:description" content="LIMI AI embeds a conversation-first intelligence across your ceiling, walls, floors, and tables — invisible by design, intelligent by nature." />
        <meta property="twitter:image" content="https://limi-ai.vercel.app/limi-logo.png" />
        
        {/* Favicon for social media */}
        <link rel="icon" type="image/png" href="/limi-logo.png" />
        <script dangerouslySetInnerHTML={{
          __html: `
            // Function to update favicon based on theme
            function updateFavicon(isDark) {
              const favicon = document.querySelector('link[rel="icon"]');
              if (favicon) {
                favicon.href = isDark ? '/limi-logo.svg' : '/limi-logo-black.svg';
              }
            }

            // Check for saved theme preference or use system preference
            const savedTheme = localStorage.getItem('theme');
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            // Apply theme
            if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
              document.documentElement.classList.add('dark');
              document.documentElement.style.colorScheme = 'dark';
              updateFavicon(true);
            } else {
              document.documentElement.classList.remove('dark');
              document.documentElement.style.colorScheme = 'light';
              updateFavicon(false);
            }
            
            // Listen for system theme changes
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            function handleSystemThemeChange(e) {
              if (!localStorage.getItem('theme')) {
                const isDark = e.matches;
                if (isDark) {
                  document.documentElement.classList.add('dark');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.style.colorScheme = 'light';
                }
                updateFavicon(isDark);
              }
            }
            
            mediaQuery.addEventListener('change', handleSystemThemeChange);
            
            // Cleanup event listener on component unmount
            window.addEventListener('beforeunload', () => {
              mediaQuery.removeEventListener('change', handleSystemThemeChange);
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
