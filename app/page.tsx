export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="text-5xl font-bold md:text-7xl">
          Summit Web Solutions
        </h1>

        <p className="mt-6 max-w-2xl text-xl text-gray-300">
          We build modern websites that help small businesses attract more
          customers, build trust, and grow online.
        </p>

        <button className="mt-8 rounded-full bg-white px-8 py-3 font-semibold text-black">
          Get Your Free Website Audit
        </button>
      </section>
    </main>
  );
}