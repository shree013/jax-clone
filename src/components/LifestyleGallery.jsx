import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import lifestyle1 from '../assets/images/lifestyle-1.jpg';
import lifestyle2 from '../assets/images/lifestyle-2.jpg';
import lifestyle3 from '../assets/images/lifestyle-3.jpg';

gsap.registerPlugin(ScrollTrigger);

const LifestyleGallery = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const imagesRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from(headingRef.current, {
        

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Images reveal with stagger
      imagesRef.current.forEach((img, i) => {
        if (!img) return;
        
        gsap.from(img, {
          scrollTrigger: {
            trigger: img,
            start: "top 85%",
            toggleActions: "play none none reverse"
          },
          scale: 0.9,
          opacity: 0,
          duration: 1.2,
          delay: i * 0.2,
          ease: "power3.out"
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="lifestyle" className="py-24 lg:py-32 relative overflow-hidden" style={{ backgroundColor: '#FFF8E7' }}>
      {/* Retro wallpaper pattern background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="retroPattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="20" fill="none" stroke="#FF6B00" strokeWidth="2"/>
              <circle cx="30" cy="30" r="10" fill="#FFB800" opacity="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#retroPattern)"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* EXACT HEADING: "BECAUSE ORDINARY IS NOT IN OUR VOCABULARY" */}
        <div ref={headingRef} className="text-center mb-16 lg:mb-24">
          <h2 
            className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight uppercase tracking-tight"
            style={{ fontFamily: "Impact, 'Arial Black', sans-serif", color: '#8B4513' }}
          >
            BECAUSE ORDINARY IS NOT<br className="hidden md:block"/>
            <span style={{ color: '#FF6B00' }}>IN OUR VOCABULARY</span>
          </h2>
        </div>

        {/* Full-width Lifestyle Images */}
        <div className="space-y-8 lg:space-y-12">
          {/* Image 1 - Guy with snacks (FULL WIDTH) */}
          <div 
            ref={el => imagesRef.current[0] = el}
            className="relative group overflow-hidden rounded-3xl shadow-2xl"
          >
            <div className="aspect-[16/10] lg:aspect-[16/8] relative overflow-hidden">
              <img 
                src={lifestyle1} 
                alt="Friends enjoying Jax snacks"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            {/* Hover overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }}>
              <div className="absolute bottom-8 left-8">
                <p className="text-white font-black text-2xl uppercase tracking-wider" style={{ fontFamily: "Impact, 'Arial Black', sans-serif" }}>JAX MOMENTS</p>
              </div>
            </div>
          </div>

          {/* Images 2 & 3 - Side by side */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Image 2 - Woman with pink sweater */}
            <div 
              ref={el => imagesRef.current[1] = el}
              className="relative group overflow-hidden rounded-3xl shadow-2xl"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  src={lifestyle2} 
                  alt="Woman enjoying Jax snacks"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }}>
                <div className="absolute bottom-8 left-8">
                  <p className="text-white font-black text-xl uppercase tracking-wider" style={{ fontFamily: "Impact, 'Arial Black', sans-serif" }}>SHARE THE JOY</p>
                </div>
              </div>
            </div>

            {/* Image 3 - Couple at table */}
            <div 
              ref={el => imagesRef.current[2] = el}
              className="relative group overflow-hidden rounded-3xl shadow-2xl"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  src={lifestyle3} 
                  alt="Couple enjoying Jax snacks"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }}>
                <div className="absolute bottom-8 left-8">
                  <p className="text-white font-black text-xl uppercase tracking-wider" style={{ fontFamily: "Impact, 'Arial Black', sans-serif" }}>GOOD TIMES</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifestyleGallery;