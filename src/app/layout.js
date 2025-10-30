import { Geist } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "LIMI AI - The Ambient AI Infrastructure for Your Space",
  description: "LIMI AI embeds a conversation-first intelligence across your space",
    icons: {
    icon: '/limi-logo.svg', // or /icon.png,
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
        <link rel="preload" href="/limi-logo.svg" as="image" type="image/svg+xml" />
        <link rel="icon" href="/limi-logo.svg" type="image/svg+xml" sizes="any" />
        <link rel="icon" href="/limi-logo.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/limi-logo.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/limi-logo.svg" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${geist.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
