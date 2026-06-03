import React, { useRef, useLayoutEffect, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroImage from '../assets/images/hero-curls.png';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const bagContainerRef = useRef(null);
  const leftHalfRef = useRef(null);
  const rightHalfRef = useRef(null);
  const dustRef = useRef(null);
  const crunchTextRef = useRef(null);
  const crunchText2Ref = useRef(null);
  const scrollArrowRef = useRef(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [bagPosition, setBagPosition] = useState({ x: 0, y: 0 });
  const dragStartPos = useRef({ x: 0, y: 0 });
  const bagStartPos = useRef({ x: 0, y: 0 });

  // Mouse move handler for dragging
  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragStartPos.current.x;
    const deltaY = e.clientY - dragStartPos.current.y;
    
    const newX = bagStartPos.current.x + deltaX;
    const newY = bagStartPos.current.y + deltaY;
    
    setBagPosition({ x: newX, y: newY });
    
    if (bagContainerRef.current) {
      bagContainerRef.current.style.transform = `translate(${newX}px, ${newY}px)`;
    }
  }, [isDragging]);

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    bagStartPos.current = { ...bagPosition };
    
    if (bagContainerRef.current) {
      bagContainerRef.current.style.cursor = 'grabbing';
    }
  };

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    if (bagContainerRef.current) {
      bagContainerRef.current.style.cursor = 'grab';
    }
  }, []);

  // Touch handlers
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    setIsDragging(true);
    dragStartPos.current = { x: touch.clientX, y: touch.clientY };
    bagStartPos.current = { ...bagPosition };
  };

  const handleTouchMove = useCallback((e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    
    const deltaX = touch.clientX - dragStartPos.current.x;
    const deltaY = touch.clientY - dragStartPos.current.y;
    
    const newX = bagStartPos.current.x + deltaX;
    const newY = bagStartPos.current.y + deltaY;
    
    setBagPosition({ x: newX, y: newY });
    
    if (bagContainerRef.current) {
      bagContainerRef.current.style.transform = `translate(${newX}px, ${newY}px)`;
    }
  }, [isDragging]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleTouchEnd);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    }
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  // Main scroll animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // ===== BAG MOVES DOWN ON SCROLL =====
      gsap.to(bagContainerRef.current, {
        y: 250,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "60% top",
          scrub: 1
        }
      });

      // Idle floating animation
      gsap.to(bagContainerRef.current, {
        y: "+=-8",
        rotation: 1,
        duration: 2.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          toggleActions: "play pause resume pause"
        }
      });

      // ===== STEP 1: CRUNCH TEXT POPS UP FIRST =====
      // Text appears when user starts scrolling
      const crunchTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "5% top",
          end: "25% top",
          scrub: true
        }
      });

      // CRUNCH appears with pop
      crunchTl.fromTo(crunchTextRef.current,
        { scale: 0.2, opacity: 0, y: 100, filter: 'blur(10px)' },
        { scale: 1.2, opacity: 1, y: 0, filter: 'blur(0px)', ease: "back.out(1.7)" }
      );

      crunchTl.to(crunchTextRef.current, {
        scale: 1,
        duration: 0.2
      });

      // CRUNCH! appears with pop
      crunchTl.fromTo(crunchText2Ref.current,
        { scale: 0.2, opacity: 0, y: 100, filter: 'blur(10px)' },
        { scale: 1.2, opacity: 1, y: 0, filter: 'blur(0px)', ease: "back.out(1.7)" },
        "-=0.3"
      );

      crunchTl.to(crunchText2Ref.current, {
        scale: 1,
        duration: 0.2
      });

      // ===== STEP 2: TEXT BLURS AND DISAPPEARS =====
      const blurTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "25% top",
          end: "45% top",
          scrub: true
        }
      });

      // Both texts blur and fade out
      blurTl.to([crunchTextRef.current, crunchText2Ref.current], {
        opacity: 0,
        filter: 'blur(20px)',
        scale: 1.5,
        y: -50,
        ease: "power2.in"
      });

      // ===== STEP 3: SCROLL ARROW APPEARS =====
      gsap.fromTo(scrollArrowRef.current,
        { opacity: 0, y: 30, scale: 0.5 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "40% top",
            end: "55% top",
            scrub: true
          }
        }
      );

      // Arrow glows when fully visible
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "55% top",
        onEnter: () => {
          gsap.to(scrollArrowRef.current, {
            filter: 'drop-shadow(0 0 15px #FF6B00) drop-shadow(0 0 30px #FFB800)',
            scale: 1.2,
            duration: 0.5,
            yoyo: true,
            repeat: -1
          });
        },
        onLeaveBack: () => {
          gsap.to(scrollArrowRef.current, {
            filter: 'none',
            scale: 1,
            duration: 0.3
          });
        }
      });

      // Scroll-triggered rip animation for bag
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "30% top",
        end: "50% top",
        onEnter: () => runRipAnimation(),
        onLeaveBack: () => resetAnimation()
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const runRipAnimation = () => {
    const tl = gsap.timeline();

    tl.to(bagContainerRef.current, {
      scaleX: 0.92,
      scaleY: 0.98,
      duration: 0.2,
      ease: "power2.in"
    });

    tl.to(leftHalfRef.current, {
      x: -200,
      y: 100,
      rotation: -30,
      duration: 0.8,
      ease: "power3.out"
    }, "rip");

    tl.to(rightHalfRef.current, {
      x: 200,
      y: 100,
      rotation: 30,
      duration: 0.8,
      ease: "power3.out"
    }, "rip");

    const dustParticles = dustRef.current?.children || [];
    tl.to(dustParticles, {
      opacity: 1,
      scale: 1,
      duration: 0.05,
      stagger: 0.005
    }, "rip-=0.1");

    Array.from(dustParticles).forEach((particle, i) => {
      const angle = (i / dustParticles.length) * Math.PI * 2;
      const distance = 100 + Math.random() * 300;
      const vx = Math.cos(angle) * distance;
      const vy = Math.sin(angle) * distance - 150;
      
      gsap.to(particle, {
        x: vx,
        y: vy,
        opacity: 0,
        scale: 0,
        duration: 1.5 + Math.random() * 1,
        ease: "power2.out",
        delay: 0.1
      });
    });
  };

  const resetAnimation = () => {
    gsap.set([leftHalfRef.current, rightHalfRef.current], {
      x: 0, y: 0, rotation: 0, clearProps: "all"
    });
    gsap.set(bagContainerRef.current, {
      scaleX: 1, scaleY: 1, clearProps: "transform"
    });
    const dustParticles = dustRef.current?.children || [];
    gsap.set(dustParticles, { opacity: 0, scale: 0, x: 0, y: 0 });
    setBagPosition({ x: 0, y: 0 });
  };

  const generateDustParticles = () => {
    const particles = [];
    const colors = ['#FFB800', '#FF6B00', '#FFD700', '#FFA500', '#FF8C00', '#FFE4B5', '#FFFFFF'];
    
    for (let i = 0; i < 150; i++) {
      const size = 2 + Math.random() * 15;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      particles.push(
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: size,
            height: size,
            backgroundColor: color,
            left: '50%',
            top: '50%',
            opacity: 0,
            transform: 'translate(-50%, -50%) scale(0)',
            boxShadow: `0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color}80`,
            filter: 'blur(0.5px)'
          }}
        />
      );
    }
    return particles;
  };

  return (
    <section 
      ref={containerRef}
      id="hero"
      className="relative w-full min-h-[115px] overflow-hidden flex flex-col"
      style={{ backgroundColor: '#FDC230' }}
    >
      {/* Header */}
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 py-6">
        <div 
  className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter"
  style={{ 
    position: 'absolute',
    right: '20px',
    top: '20px',
    fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
    fontFamily: "Impact, 'Arial Black', sans-serif", 
    color: '#FF6B00', 
    WebkitTextStroke: '1px #000', 
    textShadow: '3px 3px 0px #FFB800',
    zIndex: 100
  }}
>
  JAX
</div>
        <div className="flex items-center gap-4 md:gap-8">
          <span className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold tracking-wider border-2 border-white">NEW</span>
          <a href="#" className="text-sm md:text-base font-bold tracking-wide text-black hover:underline">Discover Jax Max</a>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-full font-bold text-sm tracking-wider">MENU</button>
      </nav>

      {/* Black Angled Panel */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-[150%] h-[70%] bg-black absolute" style={{ transform: 'rotate(-10deg) translateY(-10%)', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}></div>
      </div>

      {/* Main Hero Area */}
      <div className="relative z-10 flex-1 flex items-center justify-center min-h-[80vh]">
        <div className="relative w-full max-w-6xl mx-auto px-4">
          
          {/* DRAGGABLE SNACK BAG - CENTERED */}
          <div 
            ref={bagContainerRef}
            className="relative w-full max-w-sm mx-auto aspect-[3/4] cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            style={{ 
              touchAction: 'none',
              margin: '0 auto'
            }}
          >
            {/* Drag hint */}
            <div className="absolute -top-15 left-2/3 transform -translate-x-1/2 text-white/60 text-sm font-bold tracking-wider uppercase animate-pulse pointer-events-none">
              Drag me!
            </div>

            {/* LEFT HALF */}
            <div 
              ref={leftHalfRef}
              className="absolute top-0 left-0 w-[52%] h-full overflow-hidden"
              style={{ 
                clipPath: 'polygon(0% 0%, 100% 3%, 95% 8%, 100% 15%, 92% 22%, 98% 30%, 90% 38%, 95% 45%, 88% 52%, 94% 60%, 87% 68%, 93% 75%, 85% 82%, 92% 88%, 86% 95%, 90% 100%, 0% 100%)',
                filter: 'drop-shadow(-5px 0 10px rgba(0,0,0,0.3))'
              }}
            >
              <img 
                src={heroImage} 
                alt="Jax Left"
                className="w-[192.3%] h-full object-cover pointer-events-none"
                style={{ objectPosition: 'right center' }}
                draggable={false}
              />
              <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-l from-yellow-400/60 to-transparent"></div>
            </div>

            {/* RIGHT HALF */}
            <div 
              ref={rightHalfRef}
              className="absolute top-0 right-0 w-[52%] h-full overflow-hidden"
              style={{ 
                clipPath: 'polygon(0% 3%, 100% 0%, 100% 100%, 0% 100%, 5% 95%, 10% 88%, 3% 82%, 8% 75%, 2% 68%, 7% 60%, 1% 52%, 6% 45%, 0% 38%, 5% 30%, 0% 22%, 4% 15%, 0% 8%)',
                filter: 'drop-shadow(5px 0 10px rgba(0,0,0,0.3))'
              }}
            >
              <img 
                src={heroImage} 
                alt="Jax Right"
                className="w-[192.3%] h-full object-cover pointer-events-none"
                style={{ objectPosition: 'right center', marginLeft: '-92.3%' }}
                draggable={false}
              />
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-r from-yellow-400/60 to-transparent"></div>
            </div>

            {/* Dust particles */}
            <div ref={dustRef} className="absolute inset-0 pointer-events-none overflow-visible">
              {generateDustParticles()}
            </div>

            {/* CRUNCH TEXT - Centered over the bag */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
              <h2 
                ref={crunchTextRef}
                className="text-5xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight opacity-0"
                style={{ 
                  fontFamily: "'Permanent Marker', 'Brush Script MT', cursive",
                  textShadow: '4px 4px 0px rgba(0,0,0,0.4)',
                  transform: 'rotate(-3deg)'
                }}
              >
                CRUNCH
              </h2>
              <h2 
                ref={crunchText2Ref}
                className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight -mt-2 opacity-0"
                style={{ 
                  fontFamily: "'Permanent Marker', 'Brush Script MT', cursive",
                  color: '#FF6B00',
                  textShadow: '4px 4px 0px rgba(0,0,0,0.4)',
                  transform: 'rotate(-3deg)'
                }}
              >
                CRUNCH!
              </h2>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll arrow section - appears after text disappears */}
      <div className="relative z-20 flex flex-col items-center justify-center pb-16 pt-8 min-h-[30vh]">
        <p className="text-black/60 text-sm font-bold tracking-wider uppercase mb-4 animate-pulse">
          Scroll down
        </p>
        <div 
          ref={scrollArrowRef}
          className="opacity-0 transition-all duration-300"
        >
          <svg className="w-12 h-12 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;