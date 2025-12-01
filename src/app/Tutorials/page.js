export const metadata = { title: "Tutorials | LIMI", description: "Learn to configure and use LIMI modules and experiences." };

export default function TutorialsPage() {
  return (
    <main className="bg-white">
      <section className="w-full flex justify-center font-[poppins] py-20 px-6 md:px-12 lg:px-16">
        <div className="max-w-6xl w-full">
          <h1 className="text-[34px] md:text-[42px] font-semibold text-[#1A1A1A] mb-3">Tutorials</h1>
          <p className="text-[16px] md:text-[18px] text-[#444] mb-10 max-w-3xl">Guided walkthroughs for setup, configuration, and everyday use.</p>
          <ul className="space-y-4 text-[#444]">
            <li>Getting started with the LIMI Hub (coming soon)</li>
            <li>Swapping modules in under 10 seconds (coming soon)</li>
            <li>Voice, gesture, and touch controls (coming soon)</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
