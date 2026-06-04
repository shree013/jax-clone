import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

const FlavorsMarquee = () => {
  const marqueeRef = useRef(null);

  const animRef = useRef(null);

  useLayoutEffect(() => {
    const marquee = marqueeRef.current;
    const content = marquee.innerHTML;
    marquee.innerHTML = content + content + content;

    animRef.current = gsap.to(marquee, {
      x: "-33.333%",
      duration: 25,
      ease: "none",
      repeat: -1
    });
  }, []);

  const pause = () => animRef.current?.pause();
  const resume = () => animRef.current?.resume();

  const flavors = [
    { text: "CHEDDAR CHEESE", opacity: "opacity-20" },
    { text: "HOT & CRUNCHY", opacity: "opacity-100" },
    { text: "REAL CHEESE", opacity: "opacity-20" },
    { text: "PUFFED CURLS", opacity: "opacity-100" },
    { text: "JAX MAX", opacity: "opacity-20" },
    { text: "MADE WITH REAL CHEESE", opacity: "opacity-100" },
  ];

  return (
    <section className="py-16 lg:py-20 bg-jax-orange overflow-hidden relative cursor-pointer" onMouseEnter={pause} onMouseLeave={resume}>
      <div className="relative">
        <div ref={marqueeRef} className="flex whitespace-nowrap">
          {flavors.map((flavor, index) => (
            <span 
              key={index}
              className={`text-5xl md:text-7xl lg:text-8xl font-black text-white ${flavor.opacity} mx-8 lg:mx-12 uppercase tracking-tight flex-shrink-0`}
              style={{fontFamily: "Impact, 'Arial Black', sans-serif"}}
            >
              {flavor.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlavorsMarquee;