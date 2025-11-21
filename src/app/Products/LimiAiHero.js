"use client";

import Image from "next/image";
import BaseImg from "@/assets/images/baseimage.png";

export default function LimiAIHero() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">

      {/* ---- BASE IMAGE (visible normally at bottom) ---- */}
      <Image
        src={BaseImg}
        alt="Base"
        fill
        className="object-cover animate-zoomfade"
        priority
      />

      {/* ---- WHITE TOP LAYER with TEXT CUT OUT ---- */}
      <div className="absolute top-0 left-0 w-full h-[55%] bg-white animate-softReveal flex items-center justify-center">
        <h1
          className="
            text-[70px] md:text-[160px] font-extrabold uppercase tracking-[20px]
            text-transparent bg-clip-text select-none
            animate-textDrop
          "
          style={{
            backgroundImage: `url(${BaseImg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          LIMI AI
        </h1>
      </div>
    </section>
  );
}
