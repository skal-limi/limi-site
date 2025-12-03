"use client";
import { motion } from "framer-motion";
import Story from "../../assets/images/storyimage.png"
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function OurStory({ onNavigate }) {
  const router = useRouter();
  return (
    <section className="w-full bg-white font-[poppins] flex justify-center items-center min-h-screen overflow-hidden">

      <div className="max-w-[1500px] w-full grid grid-cols-1 md:grid-cols-[60%_40%] pt-24 pb-32 md:px-0">

        {/* LEFT IMAGE — DRAWER OPEN ANIMATION, NO LEFT MARGIN */}

        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          transition={{ duration: 1.25, ease: "easeOut" }}
          className="relative w-full h-[450px]"
        >
          <Image
            src={Story}
            alt="Our Story"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        {/* RIGHT CONTENT */}
        <div className="flex flex-col justify-center px-10 md:px-16 lg:pr-24">

          <h2 className="text-[34px] mt-6 sm:mt-0 md:text-[36px] font-semibold text-[#1A1A1A] mb-10">
            Our Story
          </h2>

          <p className="text-[21px] md:text-[23px] font-poppins font-medium leading-[1.4] text-[#7E7F81] mb-12">
            We're Not a Light Company <br />
            We're a Platform of AI.
          </p>
          <p className="text-[16px] text-[#7E7F81] leading-7 mb-12 max-w-[400px]">
            We began with light because every space already has one – and that’s the
            perfect foundation for intelligence. But what we’re building goes far beyond
            illumination.
            <br /><br />
            LIMI AI is a platform that lets you install, upgrade, and orchestrate any form
            of ambient intelligence<br /> – from voice and motion to full spatial awareness<br />–
            using the same modular infrastructure.
          </p>

          {/* BUTTON — PERFECT BOTTOM RIGHT ALIGN */}
          <div className="flex justify-end w-full">
            <button
              // onClick={() => router.push("/vision")}
              className="text-[17px] font-medium text-[#7E7F81] font-medium border-b border-[#333] pb-[2px] hover:border-black hover:text-black transition-all duration-200"
            >
              Our Vision ›
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
