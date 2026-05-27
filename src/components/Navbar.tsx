import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#accueil', label: 'Accueil' },
    { href: '#services', label: 'Formations' },
    { href: '#apropos', label: 'À propos' },
    { href: '#horaires', label: 'Horaires' },
    { href: '#temoignages', label: 'Avis' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-primary-900/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#accueil" className="flex items-center gap-3 group">
            <img
              src="/images/logo-sinapi.png"
              alt="SINAPI Auto École"
              className="h-12 w-12 rounded-xl object-cover shadow-md group-hover:shadow-lg transition-shadow"
            />
            <div className="flex flex-col">
              <span
                className={`text-xl font-extrabold tracking-tight transition-colors ${
                  scrolled ? 'text-primary-700' : 'text-white'
                }`}
              >
                SINAPI
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.2em] -mt-1 transition-colors ${
                  scrolled ? 'text-accent-600' : 'text-accent-400'
                }`}
              >
                Auto École
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10 ${
                  scrolled
                    ? 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+22901661231"
              className="ml-4 inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg shadow-accent-500/30 hover:shadow-accent-500/50 hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              Appeler
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-4 space-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50 font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+22901661231"
            className="flex items-center justify-center gap-2 bg-accent-500 text-white px-5 py-3 rounded-xl font-semibold mt-3"
          >
            <Phone className="w-4 h-4" />
            01 66 12 31 58
          </a>
        </div>
      </div>
    </nav>
  );
}
