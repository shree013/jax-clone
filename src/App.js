import React, { useEffect } from 'react';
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
  // Enable triple click navigation
  useTripleClick();

  useEffect(() => {
    ScrollTrigger.refresh();
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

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
    </div>
  );
}

export default App;