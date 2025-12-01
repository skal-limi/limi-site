import Image from "next/image";

export const metadata = {
  title: "Our Vision | LIMI",
  description:
    "LIMI's vision: a modular, future-ready lighting platform that adapts to people — no rewiring, no tools, no downtime.",
};

export default function VisionPage() {
  return (
    <main className="bg-white">
      <section className="w-full flex justify-center font-[poppins]">
        <div className="max-w-[1400px] w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 px-6 md:px-12 lg:px-16 py-20 md:py-28">
          {/* LEFT: CONTENT */}
          <div className="flex flex-col justify-center order-2 md:order-1">
            <h1 className="text-[34px] md:text-[42px] font-semibold text-[#1A1A1A] mb-6">
              Our Vision
            </h1>
            <p className="text-[16px] md:text-[18px] leading-7 text-[#444] mb-6 max-w-[650px]">
              LIMI was founded with a clear vision: to create lighting that evolves with you. We
              believe that lighting should adapt to people's needs, not the other way around—no
              rewiring, no tools, no downtime.
            </p>
            <p className="text-[16px] md:text-[18px] leading-7 text-[#444] mb-8 max-w-[650px]">
              Our mission is to deliver a modular, future-ready platform that empowers users to
              transform their spaces effortlessly. Through smart design, swappable components, and our
              one-of-a-kind mounting system, we're redefining what lighting can be.
            </p>
            <div className="text-[14px] md:text-[15px] text-black/60">Founded in 2024</div>
          </div>

          {/* RIGHT: IMAGE */}
          <div className="relative h-[320px] sm:h-[420px] md:h-[520px] lg:h-[560px] w-full order-1 md:order-2 rounded-md overflow-hidden">
            <Image
              src="/version2/section_9.webp"
              alt="LIMI modular lighting vision"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>
    </main>
  );
}
