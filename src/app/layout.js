import { Geist } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "LIMI AI - The Ambient AI Infrastructure for Your Space",
  description: "LIMI AI embeds a conversation-first intelligence across your space",
};

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
