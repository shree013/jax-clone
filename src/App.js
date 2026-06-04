import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import FlavorsMarquee from './components/FlavorsMarquee';
import LifestyleGallery from './components/LifestyleGallery';
import Footer from './components/Footer';
import useTripleClick from './hooks/useTripleClick';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useTripleClick();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    ScrollTrigger.refresh();
    document.documentElement.style.scrollBehavior = 'smooth';
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="relative bg-jax-cream">
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        <FlavorsMarquee />
        <LifestyleGallery />
      </main>
      <Footer />

      {/* Back to Top FAB */}
      <button
        onClick={scrollTop}
        aria-label="Back to top"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 999,
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #FF6B00, #FFB800)',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(255,107,0,0.5)',
          opacity: showTop ? 1 : 0,
          transform: showTop ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.8)',
          transition: 'opacity 0.3s, transform 0.3s',
          pointerEvents: showTop ? 'auto' : 'none',
        }}
      >
        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}

export default App;
