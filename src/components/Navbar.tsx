export default function Navbar() {
  return (
    <header className="nav fixed inset-x-0 top-0 z-50 border-b border-line bg-black/90 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex min-h-11 items-center font-display text-lg font-bold tracking-tight"
        >
          Ibnu
        </a>
        <nav aria-label="Main" className="flex items-center gap-6 text-sm">
          <a href="#work" className="nav-link flex min-h-11 items-center text-gray-light transition-colors hover:text-white">
            Work
          </a>
          <a href="#certificates" className="nav-link flex min-h-11 items-center text-gray-light transition-colors hover:text-white">
            Certificates
          </a>
          <a href="#contact" className="nav-link flex min-h-11 items-center text-gray-light transition-colors hover:text-white">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
