"use client";

import Image from "next/image";
import chainIcon from "@/assets/images/chain-icon.png";
import flashIcon from "@/assets/images/flash-icon.png";
import doctorIcon from "@/assets/images/doctor-icon.png";
import glossyIcon from "@/assets/images/glossy-icon.png";

const partners = [
  { name: "Chain", icon: chainIcon },
//   { name: "Border", icon: borderIcon },
  { name: "Flash", icon: flashIcon },
  { name: "Doctor", icon: doctorIcon },
  { name: "Glossy", icon: glossyIcon },
];

const stats = [
  { value: "42%", label: "Trend Prediction & Adaptation" },
  { value: "350+", label: "Stock & Demand Optimization" },
  { value: "24+", label: "Performance-Driven Product Development" },
  { value: "24+", label: "Performance-Driven Product Development" },
];

export const Analyticsinsights = () => {
  return (
    <section className="bg-white text-black">
      <div className="bg-[#f6f6f4] px-6 sm:px-12 lg:px-24 py-10 text-center border-b border-gray-200">
        <p className="text-xs sm:text-sm tracking-[0.35em] uppercase text-gray-500">
          Partnered with finance leaders around the world
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-10 text-gray-700">
          {partners.map(({ name, icon }) => (
            <div key={name} className="flex items-center gap-3 text-xl font-semibold text-[#4a4a3f]">
              <Image src={icon} alt={`${name} logo`} width={20} height={20} className="h-4 w-auto opacity-70" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 sm:px-12 lg:px-24 py-16 space-y-12">
        <div className="grid gap-10 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] items-start">
          <div className="space-y-3">
            <h2 className="text-4xl sm:text-5xl font-semibold leading-tight text-[#111]">
              Analytics &
              <br />
              Insights
            </h2>
          
          </div>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Gain powerful insights into lighting performance, customer behaviour, and market trends
            to optimize your strategy and maximize growth.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-3">
              <div className="text-4xl font-semibold text-black">{stat.value}</div>
              <p className="text-sm text-gray-600 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
