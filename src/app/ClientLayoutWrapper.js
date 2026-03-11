"use client";

import React from "react";
import MinimalNav from "./components/MinimalNav";
import SmoothScrollProvider from "./components/SmoothScrollProvider";

export default function ClientLayoutWrapper({ children }) {
  return (
    <SmoothScrollProvider>
      <MinimalNav />
      <main className="w-full max-w-full overflow-x-hidden">
        {children}
      </main>
    </SmoothScrollProvider>
  );
}
