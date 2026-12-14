export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-xl font-bold tracking-wide">
          Summit Web Solutions
        </h1>

        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#">Services</a>
          <a href="#">Process</a>
          <a href="#">Portfolio</a>
          <a href="#">Contact</a>
        </div>
      </nav>


      {/* Hero */}
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-gray-400">
          Your Partner In Online Growth
        </p>

        <h2 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">
          Grow Your Business With A Stronger Online Presence
        </h2>

        <p className="mt-8 max-w-3xl text-lg text-gray-300 md:text-xl">
          Summit Web Solutions helps businesses build trust, attract customers,
          and grow through premium websites, strategic SEO, and intelligent
          digital solutions.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">

          <button className="rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:bg-gray-200">
            Get Your Free Growth Audit
          </button>

          <button className="rounded-full border border-gray-600 px-8 py-4 font-semibold transition hover:border-white">
            Explore Services
          </button>

        </div>

      </section>


      {/* Trust Pillars */}
      <section className="grid gap-6 px-8 pb-24 md:grid-cols-3">

        <div className="rounded-2xl border border-gray-800 p-8">
          <h3 className="text-2xl font-semibold">
            Premium Websites
          </h3>

          <p className="mt-4 text-gray-400">
            Modern, fast, mobile-first websites designed to turn visitors into customers.
          </p>
        </div>


        <div className="rounded-2xl border border-gray-800 p-8">
          <h3 className="text-2xl font-semibold">
            Strategic Growth
          </h3>

          <p className="mt-4 text-gray-400">
            Improve visibility and help customers discover your business online.
          </p>
        </div>


        <div className="rounded-2xl border border-gray-800 p-8">
          <h3 className="text-2xl font-semibold">
            AI-Powered Solutions
          </h3>

          <p className="mt-4 text-gray-400">
            Use intelligent automation to save time and improve customer experiences.
          </p>
        </div>

      </section>


      {/* Process */}
      <section className="px-8 py-20 text-center">

        <h2 className="text-4xl font-bold">
          Our Growth Process
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">

          <div>
            <h3 className="text-xl font-semibold">
              01. Discover
            </h3>
            <p className="mt-3 text-gray-400">
              We understand your business, customers, and goals.
            </p>
          </div>


          <div>
            <h3 className="text-xl font-semibold">
              02. Build
            </h3>
            <p className="mt-3 text-gray-400">
              We create a digital presence designed for growth.
            </p>
          </div>


          <div>
            <h3 className="text-xl font-semibold">
              03. Grow
            </h3>
            <p className="mt-3 text-gray-400">
              We help optimize your online success over time.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="px-8 py-24 text-center">

        <h2 className="text-4xl font-bold">
          Ready To Grow Your Business?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-gray-400">
          Discover opportunities to strengthen your online presence with a free growth audit.
        </p>

        <button className="mt-8 rounded-full bg-white px-10 py-4 font-semibold text-black">
          Request Your Audit
        </button>

      </section>


    </main>
  );
}