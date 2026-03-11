"use client";

import dynamic from "next/dynamic";

const MinimalFooter = dynamic(() => import("@/app/components/MinimalFooter"));

export default function DownloadsPage() {
  return (
    <div className="bg-black min-h-screen">
      <section className="pt-32 md:pt-40 pb-24 md:pb-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#98CCA5] mb-4">
            Resources
          </p>
          <h1
            className="font-amenti font-medium text-white mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Downloads
          </h1>
          <p className="text-[#A0A0A0] max-w-xl mx-auto mb-16">
            Technical specifications, product brochures, and media assets.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Product Brochure", type: "PDF" },
              { title: "Technical Specs", type: "PDF" },
              { title: "Media Kit", type: "ZIP" },
              { title: "Installation Guide", type: "PDF" },
              { title: "Brand Assets", type: "ZIP" },
              { title: "Integration Docs", type: "PDF" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#111] border border-white/5 rounded-xl p-6 text-left hover:border-[#98CCA5]/20 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#98CCA5] bg-[#98CCA5]/10 px-2 py-1 rounded">
                    {item.type}
                  </span>
                </div>
                <h3 className="font-amenti text-base text-white">
                  {item.title}
                </h3>
                <p className="text-[#A0A0A0] text-xs mt-1">Coming soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MinimalFooter />
    </div>
  );
}
