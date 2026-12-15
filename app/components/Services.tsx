export default function Services() {
  return (
    <section className="px-8 py-20">

      <div className="mx-auto max-w-6xl text-center">

        <h2 className="text-4xl font-bold">
          Solutions Designed For Business Growth
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-gray-400">
          Summit Web Solutions helps businesses strengthen their online presence
          through premium websites, strategic visibility, and intelligent digital
          solutions.
        </p>

      </div>


      <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">

        <div className="rounded-2xl border border-gray-800 p-8">

          <h3 className="text-2xl font-semibold">
            Premium Websites
          </h3>

          <p className="mt-4 text-gray-400">
            Modern, fast, mobile-first websites designed to build trust and
            convert visitors into customers.
          </p>

        </div>


        <div className="rounded-2xl border border-gray-800 p-8">

          <h3 className="text-2xl font-semibold">
            Strategic Growth
          </h3>

          <p className="mt-4 text-gray-400">
            Improve your online visibility and help more customers discover
            your business.
          </p>

        </div>


        <div className="rounded-2xl border border-gray-800 p-8">

          <h3 className="text-2xl font-semibold">
            AI-Powered Solutions
          </h3>

          <p className="mt-4 text-gray-400">
            Leverage intelligent automation to save time and improve customer
            experiences.
          </p>

        </div>

      </div>

    </section>
  );
}