export const metadata = { title: "Find a Store | LIMI", description: "Locate LIMI showrooms and partner stores near you." };

export default function FindAStorePage() {
  return (
    <main className="bg-white">
      <section className="w-full flex justify-center font-[poppins] py-20 px-6 md:px-12 lg:px-16">
        <div className="max-w-6xl w-full">
          <h1 className="text-[34px] md:text-[42px] font-semibold text-[#1A1A1A] mb-3">Find a store</h1>
          <p className="text-[16px] md:text-[18px] text-[#444] mb-10 max-w-3xl">
            Experience LIMI’s ambient intelligence in person. Explore our showrooms and partner locations worldwide.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-black mb-2">Current Showrooms</h2>
              <ul className="text-[#444] space-y-2">
                <li>Glasgow, United Kingdom</li>
                <li>Zhongshan, China</li>
              </ul>
            </div>
            <div className="rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-black mb-2">Launching Soon</h2>
              <ul className="text-[#444] space-y-2">
                <li>Dubai, United Arab Emirates</li>
                <li>Copenhagen, Denmark</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
