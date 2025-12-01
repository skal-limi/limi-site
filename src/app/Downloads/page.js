export const metadata = { title: "Downloads | LIMI", description: "Access LIMI resources, brand assets, and product documentation." };

export default function DownloadsPage() {
  return (
    <main className="bg-white">
      <section className="w-full flex justify-center font-[poppins] py-20 px-6 md:px-12 lg:px-16">
        <div className="max-w-6xl w-full">
          <h1 className="text-[34px] md:text-[42px] font-semibold text-[#1A1A1A] mb-3">Downloads</h1>
          <p className="text-[16px] md:text-[18px] text-[#444] mb-10 max-w-3xl">Guides, brand assets, and technical documents.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-black mb-2">Brand</h2>
              <ul className="text-[#444] space-y-2">
                <li>Logo pack (on request)</li>
                <li>Press kit (on request)</li>
              </ul>
            </div>
            <div className="rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-black mb-2">Product</h2>
              <ul className="text-[#444] space-y-2">
                <li>User manual (coming soon)</li>
                <li>Installer guide (coming soon)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
