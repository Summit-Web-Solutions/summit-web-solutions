export default function Footer() {
  return (
    <footer className="border-t border-gray-800 px-8 py-12">

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">

        <div>
          <h3 className="text-xl font-bold">
            Summit Web Solutions
          </h3>

          <p className="mt-2 text-gray-400">
            Building premium websites that help businesses grow.
          </p>
        </div>

        <div className="text-center md:text-right">

          <p className="text-gray-400">
            © 2026 Summit Web Solutions
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Your Partner In Online Growth
          </p>

        </div>

      </div>

    </footer>
  );
}