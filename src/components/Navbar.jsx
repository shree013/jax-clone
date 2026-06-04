import React, { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Flavors', id: 'flavors' },
  { label: 'About', id: 'lifestyle' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['hero', 'flavors', 'lifestyle'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <nav
      className="fixed top-0 w-full z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center relative">

        {/* Logo - LEFT */}
        <button
          onClick={(e) => scrollTo(e, 'hero')}
          className="text-2xl md:text-3xl font-black tracking-wider uppercase cursor-pointer border-none bg-transparent"
          style={{ fontFamily: "Impact, 'Arial Black', sans-serif", color: '#FF6B00' }}
          aria-label="Go to top"
        >
          JAX SNACKS
        </button>

        {/* Nav links - CENTER (absolute) */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => scrollTo(e, id)}
              className="button-30"
              role="button"
              style={activeSection === id ? { color: '#FF6B00', borderBottom: '2px solid #FF6B00' } : {}}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Shop Now - RIGHT (pushed with ml-auto) */}
        <div className="hidden md:flex ml-auto">
          <a
            href="#flavors"
            onClick={(e) => scrollTo(e, 'flavors')}
            className="button-30 button-shop"
            role="button"
          >
            Shop Now →
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg ml-auto"
          style={{ color: scrolled ? '#FF6B00' : '#fff' }}
          onClick={() => setMobileOpen(o => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span className="block w-6 h-0.5 transition-all duration-300"
            style={{ backgroundColor: 'currentColor', transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
          <span className="block w-6 h-0.5 transition-all duration-300"
            style={{ backgroundColor: 'currentColor', opacity: mobileOpen ? 0 : 1 }} />
          <span className="block w-6 h-0.5 transition-all duration-300"
            style={{ backgroundColor: 'currentColor', transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: mobileOpen ? '300px' : '0',
          backgroundColor: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="px-6 pb-6 flex flex-col gap-3 pt-2">
          {NAV_LINKS.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => scrollTo(e, id)}
              className="font-bold uppercase tracking-wider text-gray-800 py-2 border-b border-gray-100 hover:text-orange-500 transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#flavors"
            onClick={(e) => scrollTo(e, 'flavors')}
            className="button-30 button-shop text-center mt-2"
          >
            Shop Now →
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
