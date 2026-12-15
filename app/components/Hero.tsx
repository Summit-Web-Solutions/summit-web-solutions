export default function Hero() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

      <p className="mb-6 text-sm uppercase tracking-[0.3em] text-gray-400">
        Your Partner In Online Growth
      </p>

      <h1 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">
        Transform Your Online Presence Into A Growth Engine
      </h1>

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
  );
}