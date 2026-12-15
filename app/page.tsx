import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <Hero />

      <Services />

      <Process />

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

      <Footer />

    </main>
  );
}