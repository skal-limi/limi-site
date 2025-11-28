"use client";
import Image from "next/image";

export default function OurStory({ onNavigate }) {
  return (
    <section className="w-full bg-white font-[poppins] flex justify-center">
      <div className="max-w-[1500px] w-full grid grid-cols-1 md:grid-cols-[60%_40%] pt-24 pb-32 md:pl-0 px-6 md:px-0">

        {/* LEFT IMAGE — SLIGHTLY REDUCED WIDTH */}
        <div className="w-full h-[450px] bg-[#8C89B3] relative flex items-end p-6 md:pl-0">
          <p className="text-white text-[15px] opacity-90">
            Image to showcase interior space
          </p>
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div className="flex flex-col justify-center px-10">

          <h2 className="text-[35px] font-semibold text-[#1A1A1A] mb-7">
            Our Story
          </h2>

          <h3 className="text-[22px] font-medium leading-snug text-[#1A1A1A] mb-8">
            We’re Not a Light Company <br />
            We’re a Platform of AI.
          </h3>

          <p className="text-[16px] text-[#4A4A4A] leading-7 mb-12 max-w-[380px]">
            We began with light because every space already has one – and that’s the 
            perfect foundation for intelligence. But what we’re building goes far beyond 
            illumination.
            <br /><br />
            LIMI AI is a platform that lets you install, upgrade, and orchestrate any form 
            of ambient intelligence – from voice and motion to full spatial awareness – 
            using the same modular infrastructure.
          </p>

          {/* UNDERLINE BUTTON — CLEAN + MINIMAL */}
          <div className="flex justify-start md:justify-end">
            <button
              onClick={() => onNavigate && onNavigate("vision")}
              className="
                font-medium text-[17px] text-[#333] tracking-wide 
                border-b border-[#333] pb-[4px] flex items-center gap-2
                hover:text-black hover:border-black transition-all duration-200
              "
            >
              Our Vision <span className="text-[20px]">›</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
