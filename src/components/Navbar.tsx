import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow">
      <nav className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between">
        
        {/* Logo / Name */}
        <h1 className="text-xl font-bold">My Portfolio</h1>

        {/* Page Links */}
        <div className="flex gap-4 mt-3 md:mt-0">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link href="/about" className="hover:text-blue-600">
            About
          </Link>
          <Link href="/projects" className="hover:text-blue-600">
            Projects
          </Link>
          <Link href="/contact" className="hover:text-blue-600">
            Contact
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mt-3 md:mt-0 text-sm">
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-600"
          >
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-600"
          >
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-600"
          >
          </a>
        </div>

      </nav>
    </header>
  );
}
