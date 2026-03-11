"use client";

import dynamic from "next/dynamic";

const MinimalFooter = dynamic(() => import("@/app/components/MinimalFooter"));

export default function PressPage() {
  return (
    <div className="bg-black min-h-screen">
      <section className="pt-32 md:pt-40 pb-24 md:pb-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
            Press
          </p>
          <h1
            className="font-amenti font-medium text-white mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            In The Press
          </h1>
          <p className="text-[#A0A0A0] max-w-xl mx-auto mb-16">
            Media coverage and press mentions about LIMI and our mission to
            build the infrastructure for physical AI.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-[#111] border border-white/5 rounded-xl p-8 text-left hover:border-white/10 transition-colors"
              >
                <p className="text-xs text-[#98CCA5] mb-2 uppercase tracking-wider">
                  Coming Soon
                </p>
                <h3 className="font-amenti text-lg text-white mb-2">
                  Press Coverage
                </h3>
                <p className="text-[#A0A0A0] text-sm">
                  Media mentions and press articles will appear here.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
