// app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "aos/dist/aos.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// Next.js (App Router) supports these in JS files too
export const metadata = {
  title: "LIMI AI - The Ambient AI Infrastructure for Your Space",
  description:
    "LIMI AI embeds a conversation-first intelligence across your ceiling, walls, floors, and tables — invisible by design, intelligent by nature.",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "LIMI AI",
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/limi-logo.svg", type: "image/svg+xml" },
      { url: "/limi-logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
      { url: "/apple-touch-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    url: "https://limiai.co/",
    title: "LIMI AI - The Ambient AI Infrastructure for Your Space",
    description:
      "LIMI AI embeds a conversation-first intelligence across your ceiling, walls, floors, and tables — invisible by design, intelligent by nature.",
    images: [{ url: "https://limiai.co/limi-logo.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LIMI AI - The Ambient AI Infrastructure for Your Space",
    description:
      "LIMI AI embeds a conversation-first intelligence across your ceiling, walls, floors, and tables — invisible by design, intelligent by nature.",
    images: ["https://limiai.co/limi-logo.png"],
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Safe preconnect */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Apply theme BEFORE hydration to avoid iOS SSR/CSR mismatch */}
        <Script id="early-theme" strategy="beforeInteractive">
          {`
            try {
              var saved = null;
              try { saved = localStorage.getItem('theme'); } catch (_) {}
              var prefersDark = (typeof window !== 'undefined' && window.matchMedia)
                ? window.matchMedia('(prefers-color-scheme: dark)').matches
                : false;
              var isDark = saved ? (saved === 'dark') : prefersDark;
              var el = document.documentElement;
              if (isDark) el.classList.add('dark'); else el.classList.remove('dark');
              el.style.colorScheme = isDark ? 'dark' : 'light';
            } catch (e) {}
          `}
        </Script>
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-200`}
      >
        {children}

        {/* iOS viewport height fix (guarded, no SSR access) */}
        <Script id="ios-viewport-fix" strategy="afterInteractive">
          {`
            (function () {
              try {
                function updateVH() {
                  var vh = window.innerHeight * 0.01;
                  document.documentElement.style.setProperty('--vh', vh + 'px');
                }
                updateVH();
                window.addEventListener('resize', updateVH, { passive: true });
                window.addEventListener('orientationchange', updateVH);
              } catch (e) {}
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
