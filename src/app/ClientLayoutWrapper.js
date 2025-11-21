"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import HeroTopBar from "./limi_version_final/components/hero/HeroTopBar";
import LimiSidebarExact from "@/components/Sidebar";

export default function ClientLayoutWrapper({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isConfigurator = pathname === '/configurator';

  useEffect(() => {
    const open = () => setIsMenuOpen(true);
    window.addEventListener("limi-menu-open", open);

    return () => window.removeEventListener("limi-menu-open", open);
  }, []);

  return (
    <>
      {!isConfigurator && (
        <>
          <HeroTopBar onMenuOpen={() => setIsMenuOpen(true)} />
          {isMenuOpen && (
            <LimiSidebarExact onClose={() => setIsMenuOpen(false)} />
          )}
        </>
      )}

      <main className={`w-full max-w-full overflow-x-hidden ${isConfigurator ? 'h-screen' : ''}`}>
        {children}
      </main>
    </>
  );
}
