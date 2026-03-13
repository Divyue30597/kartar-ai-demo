import { useState, useEffect } from 'react';

const navLinks = [
  { label: '// offerings', href: '#offerings' },
  { label: '// case studies', href: '#case-studies' },
  { label: '// about', href: '#testimonials' },
  { label: '// contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-sm'
          : 'bg-cream/90 backdrop-blur-sm'
      }`}
      style={{ borderBottom: '0.5px solid rgba(13,11,8,0.12)' }}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div
            className="w-7 h-7 flex items-center justify-center"
            style={{ background: '#4A1FBF', borderRadius: '5px' }}
          >
            <span className="text-white font-display font-bold text-xs">K</span>
          </div>
          <span className="font-display font-semibold text-sm tracking-tight text-ink uppercase">
            Kartar<span className="text-violet">.</span>AI
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-mono text-[10px] text-ink-mist hover:text-violet transition-colors tracking-wider"
                style={{ letterSpacing: '0.06em' }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="font-mono text-[10px] uppercase tracking-widest px-4 py-2 text-ink border transition-all hover:bg-ink hover:text-cream"
            style={{ border: '0.5px solid rgba(13,11,8,0.4)', borderRadius: '3px', letterSpacing: '0.08em' }}
          >
            Get Started →
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-px w-5 bg-ink transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-px w-5 bg-ink transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-5 bg-ink transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ borderTop: menuOpen ? '0.5px solid rgba(13,11,8,0.1)' : 'none' }}
      >
        <div className="bg-cream px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-[10px] text-ink-mist hover:text-violet tracking-widest uppercase"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-1 font-mono text-[10px] uppercase tracking-widest px-4 py-2.5 bg-ink text-cream text-center"
            style={{ borderRadius: '3px' }}
            onClick={() => setMenuOpen(false)}
          >
            Get Started →
          </a>
        </div>
      </div>
    </header>
  );
}
