import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onBookClick: () => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#showcase' },
  { label: 'Rentals', href: '#rentals' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" aria-label="IT Hub Home">
            <div className="w-9 h-9 rounded-xl bg-cyber-gradient flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">IT</span>
            </div>
            <div className="leading-tight">
              <span className={`font-bold text-lg tracking-tight ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                IT Hub
              </span>
              <span className={`block text-[10px] font-medium tracking-widest uppercase ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>
                Agartala
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-[#9a5d32] ${
                  scrolled ? 'text-gray-600' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+917005227299"
              className={`text-sm font-medium transition-colors duration-200 ${
                scrolled ? 'text-gray-600 hover:text-[#9a5d32]' : 'text-white/90 hover:text-white'
              }`}
            >
              +91 70052 27299
            </a>
            <button
              id="navbar-book-btn"
              onClick={onBookClick}
              className="bg-cyber-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              Book Service
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-gray-200 shadow-lg overflow-hidden"
          >
            <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-gray-50 hover:text-[#9a5d32] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                <a
                  href="tel:+917005227299"
                  className="block px-3 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-gray-50"
                >
                  Call +91 70052 27299
                </a>
                <button
                  id="mobile-book-btn"
                  onClick={() => { onBookClick(); setMenuOpen(false); }}
                  className="w-full bg-cyber-gradient text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Book a Service
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
