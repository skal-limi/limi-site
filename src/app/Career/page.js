export const metadata = { title: "Careers at LIMI", description: "Join LIMI and build the future of ambient intelligence." };

export default function CareerPage() {
  return (
    <main className="bg-white">
      <section className="w-full flex justify-center font-[poppins] py-20 px-6 md:px-12 lg:px-16">
        <div className="max-w-5xl w-full">
          <h1 className="text-[34px] md:text-[42px] font-semibold text-[#1A1A1A] mb-3">Careers</h1>
          <p className="text-[16px] md:text-[18px] text-[#444] mb-10 max-w-3xl">
            We’re assembling a world-class team across design, engineering, and operations to redefine how spaces sense, think, and respond.
          </p>
          <div className="space-y-4">
            <div className="rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-black mb-1">Open Roles</h2>
              <p className="text-[#444]">We are currently accepting general applications. Send your portfolio/CV to careers@limi.ai</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
