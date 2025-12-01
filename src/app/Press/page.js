export const metadata = { title: "Press | LIMI", description: "Press resources and media inquiries for LIMI." };

export default function PressPage() {
  return (
    <main className="bg-white">
      <section className="w-full flex justify-center font-[poppins] py-20 px-6 md:px-12 lg:px-16">
        <div className="max-w-5xl w-full">
          <h1 className="text-[34px] md:text-[42px] font-semibold text-[#1A1A1A] mb-3">Press</h1>
          <p className="text-[16px] md:text-[18px] text-[#444] mb-8 max-w-3xl">For media requests, interviews, and brand assets.</p>
          <div className="rounded-lg border border-gray-200 p-6">
            <p className="text-[#444]">Contact: press@limi.ai</p>
          </div>
        </div>
      </section>
    </main>
  );
}
