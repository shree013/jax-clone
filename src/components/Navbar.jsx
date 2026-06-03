import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.history.pushState(null, null, window.location.pathname);
  };

  return (
    <nav 
      className="fixed top-0 w-full z-50 transition-all duration-500"
      style={{ 
        backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        boxShadow: scrolled ? '0 2px 10px rgba(0,0,0,0.1)' : 'none'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex justify-between items-center">
        {/* Logo - Left Side */}
        <div 
          className="text-2xl md:text-3xl font-black tracking-wider uppercase cursor-pointer"
          style={{ fontFamily: "Impact, 'Arial Black', sans-serif", color: '#FF6B00' }}
          onClick={(e) => scrollToSection(e, 'hero')}
        >
          JAX SNACKS
        </div>

        {/* Navigation Links - TOP RIGHT with Button 30 Style */}
        <div className="hidden md:flex items-center space-x-4">
          
          {/* Flavors Button */}
          <a 
            href="#" 
            onClick={(e) => scrollToSection(e, 'flavors')}
            className="button-30"
            role="button"
          >
            Flavors
          </a>

          {/* About Button */}
          <a 
            href="#" 
            onClick={(e) => scrollToSection(e, 'lifestyle')}
            className="button-30"
            role="button"
          >
            About
          </a>

          {/* Shop Now Button - Orange accent */}
          <a 
            href="#" 
            onClick={(e) => scrollToSection(e, 'flavors')}
            className="button-30 button-shop"
            role="button"
          >
            Shop Now
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-jax-orange">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;