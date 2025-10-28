import { useState, useEffect } from "react";

const Navbar = () => {
  const [active, setActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      active
        ? 'bg-slate-900/80 backdrop-blur-xl border-b border-zinc-700/30 shadow-lg'
        : 'bg-transparent backdrop-blur-sm'
    }`}>
      <div className="px-6 sm:px-8 lg:px-12 py-4 lg:py-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl lg:text-2xl font-bold text-white">
              Portofolio
            </h1>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-6 lg:gap-8">
            <li>
              <a href="#home" className="text-sm lg:text-base font-medium text-white hover:text-blue-400 transition-all duration-300">
                Beranda
              </a>
            </li>
            <li>
              <a href="#about" className="text-sm lg:text-base font-medium text-white hover:text-blue-400 transition-all duration-300">
                Tentang
              </a>
            </li>
            <li>
              <a href="#portfolio" className="text-sm lg:text-base font-medium text-white hover:text-blue-400 transition-all duration-300">
                Portofolio
              </a>
            </li>
            <li>
              <a href="#contact" className="text-sm lg:text-base font-medium text-white hover:text-blue-400 transition-all duration-300">
                Kontak
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center group"
          >
            <span className={`absolute h-0.5 w-6 bg-white transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
            }`}></span>
            <span className={`h-0.5 w-6 bg-white transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}></span>
            <span className={`absolute h-0.5 w-6 bg-white transition-all duration-300 ${
              mobileMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
            }`}></span>
          </button>
        </div>

        {/* Mobile Menu - Glass Effect */}
        <div className={`lg:hidden absolute top-full left-0 right-0 bg-slate-900/90 backdrop-blur-2xl border-b border-zinc-700/30 transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <ul className="py-4 px-4 space-y-3">
            <li>
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-white hover:text-blue-400 transition-colors duration-300 py-2"
              >
                Beranda
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-white hover:text-blue-400 transition-colors duration-300 py-2"
              >
                Tentang
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-white hover:text-blue-400 transition-colors duration-300 py-2"
              >
                Portofolio
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-white hover:text-blue-400 transition-colors duration-300 py-2"
              >
                Kontak
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;