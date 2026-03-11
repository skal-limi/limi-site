import { Geist } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "./ClientLayoutWrapper";

export const metadata = {
  title: "LIMI — Infrastructure for Invisible AI",
  description:
    "The modular AI platform that disappears into your space. Private, local, and completely in your control.",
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
      <body
        className={`${geist.className} antialiased bg-black text-white overflow-x-hidden`}
      >
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  );
}
