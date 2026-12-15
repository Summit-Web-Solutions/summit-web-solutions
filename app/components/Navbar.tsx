export default function Navbar() {
  return (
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
  );
}