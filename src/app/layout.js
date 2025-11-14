import { Geist } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "LIMI AI - The Ambient AI Infrastructure for Your Space",
  description: "LIMI AI embeds a conversation-first intelligence across your space",
  icons: {
    icon: [
      { url: '/limi-logo-black.svg', media: '(prefers-color-scheme: light)' },
      { url: '/limi-logo-white.svg', media: '(prefers-color-scheme: dark)' }
    ]
  },
};

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Theme and Viewpo */}
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        
        {/* Favicon for light/dark mode */}
        <link rel="icon" href="/limi-logoblack.svg" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/limi-logo-white.svg" media="(prefers-color-scheme: dark)" />
        <link rel="alternate icon" href="/limi-logoblack.svg" />

        <link
          rel="preload"
          as="video"
          href="/limiFinal/base_new.webm"
          type="video/webm"
        />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://limi.ai/" />
        <meta property="og:title" content="LIMI AI - The Ambient AI Infrastructure for Your Space" />
        <meta property="og:description" content="LIMI AI embeds a conversation-first intelligence across your space" />
        <meta property="og:image" content="https://limi.ai/limi-logo.png" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://limi.ai/" />
        <meta property="twitter:title" content="LIMI AI - The Ambient AI Infrastructure for Your Space" />
        <meta property="twitter:description" content="LIMI AI embeds a conversation-first intelligence across your space" />
        <meta property="twitter:image" content="https://limi.ai/limi-logo.png" />
        
        {/* Prevents Vercel from injecting their branding */}
        <meta name="next-head-count" content="1" />
      </head>
      <body className={`${geist.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
