import { Geist } from "next/font/google";
import "./globals.css";
import Footer from "./limi_version_final/components/version2/Footer";
import ClientLayoutWrapper from "./ClientLayoutWrapper";

export const metadata = {
  title: "LIMI AI - The Ambient AI Infrastructure for Your Space",
  description: "LIMI AI embeds a conversation-first intelligence across your space",
  icons: {
    icon: [
      { url: "/limi-logo-black.svg", media: "(prefers-color-scheme: light)" },
      { url: "/limi-logo-white.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
};

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased bg-black text-white overflow-x-hidden`}>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
        <Footer />
      </body>
    </html>
  );
}
