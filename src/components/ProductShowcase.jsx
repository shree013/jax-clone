import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import productCurls from '../assets/images/product-curls.png';
import productMax from '../assets/images/product-max.png';
import productOriginal from '../assets/images/product-original.png';

gsap.registerPlugin(ScrollTrigger);

const ProductShowcase = () => {
  const sectionRef = useRef(null);
  const threeRef = useRef(null);
  const twoRef = useRef(null);
  const oneRef = useRef(null);
  const productsRef = useRef(null);
  
  const [scrollCount, setScrollCount] = useState(0);
  const [currentWord, setCurrentWord] = useState(0);
  const [isLocked, setIsLocked] = useState(true);
  const [hasCompleted, setHasCompleted] = useState(false);
  
  const wordRefs = [threeRef, twoRef, oneRef];

  const resetAll = () => {
    setScrollCount(0);
    setCurrentWord(0);
    setIsLocked(true);
    setHasCompleted(false);
    
    wordRefs.forEach(ref => {
      if (ref.current) {
        gsap.to(ref.current, {
          color: '#ccc',
          textShadow: 'none',
          scale: 1,
          duration: 0.3
        });
      }
    });
  };

  useEffect(() => {
    const handleReset = () => resetAll();
    window.addEventListener('resetProductScroll', handleReset);
    return () => window.removeEventListener('resetProductScroll', handleReset);
  }, []);

  useEffect(() => {
    if (!isLocked || hasCompleted) return;
    
    const handleWheel = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      const isInView = rect.top <= 100 && rect.bottom > 300;
      
      if (isInView) {
        e.preventDefault();
        e.stopPropagation();
        
        setScrollCount(prev => {
          const newCount = prev + 1;
          
          if (newCount % 3 === 0) {
            setCurrentWord(wordIndex => {
              const nextWord = wordIndex + 1;
              if (nextWord >= 3) {
                setIsLocked(false);
                setHasCompleted(true);
                return 3;
              }
              return nextWord;
            });
          }
          
          return newCount;
        });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isLocked, hasCompleted]);

  useEffect(() => {
    if (currentWord > 0 && currentWord <= 3) {
      const wordIndex = currentWord - 1;
      const wordEl = wordRefs[wordIndex]?.current;
      
      if (wordEl) {
        gsap.fromTo(wordEl, 
          { scale: 1 },
          { 
            textShadow: '0 0 30px #FFB800, 0 0 60px #FF6B00, 0 0 90px #FF6B00',
            scale: 1.3,
            color: '#FF6B00',
            duration: 0.5,
            ease: "power2.out",
            yoyo: true,
            repeat: 3
          }
        );
      }
    }
  }, [currentWord]);

  useLayoutEffect(() => {
    if (isLocked) return;
    
    const ctx = gsap.context(() => {
      gsap.from(productsRef.current.children, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isLocked]);

  const products = [
    {
      name: "Puffed Curls",
      flavor: "Cheddar Cheese",
      image: productCurls,
      bgColor: "#E3F8FF",
      price: "$3.99",
      oldPrice: "$4.99"
    },
    {
      name: "Jax Max", 
      flavor: "Hot & Crunchy",
      image: productMax,
      bgColor: "#DCFAFB",
      price: "$3.99",
      oldPrice: "$4.99"
    },
    {
      name: "Original",
      flavor: "Real Cheese", 
      image: productOriginal,
      bgColor: "#FFE8DF",
      price: "$3.49",
      oldPrice: "$3.99"
    }
  ];

  const getRemainingScrolls = () => {
    if (currentWord >= 3) return 0;
    return 3 - (scrollCount % 3 || 3);
  };

  return (
    <section 
      ref={sectionRef} 
      id="flavors" 
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ 
        minHeight: '100vh',
        backgroundColor: '#fff',
        fontFamily: "'Open Sans', sans-serif"
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* BIG "Three, Two, One..." TEXT */}
        <div className="text-center mb-16 lg:mb-24">
          <h2 
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight flex items-center justify-center gap-4 md:gap-8 flex-wrap"
            style={{ fontFamily: "Impact, 'Arial Black', sans-serif" }}
          >
            <span 
              ref={threeRef}
              className="transition-all duration-300"
              style={{ color: currentWord >= 1 ? '#FF6B00' : '#ddd' }}
            >
              Three
            </span>
            <span className="text-gray-300">,</span>
            <span 
              ref={twoRef}
              className="transition-all duration-300"
              style={{ color: currentWord >= 2 ? '#FF6B00' : '#ddd' }}
            >
              Two
            </span>
            <span className="text-gray-300">,</span>
            <span 
              ref={oneRef}
              className="transition-all duration-300"
              style={{ color: currentWord >= 3 ? '#FF6B00' : '#ddd' }}
            >
              One
            </span>
            <span className="text-jax-orange">...</span>
          </h2>
          
          <div className="mt-8 flex justify-center gap-3">
            {[0, 1, 2].map(i => (
              <div 
                key={i}
                className="w-4 h-4 rounded-full transition-all duration-500"
                style={{
                  backgroundColor: currentWord > i ? '#FF6B00' : '#ddd',
                  boxShadow: currentWord > i ? '0 0 15px #FF6B00, 0 0 30px #FFB800' : 'none',
                  transform: currentWord > i ? 'scale(1.3)' : 'scale(1)'
                }}
              />
            ))}
          </div>
          
          <div className="mt-6">
            {isLocked && !hasCompleted && (
              <p className="text-gray-400 text-sm font-bold tracking-wider uppercase animate-pulse">
                Scroll down {getRemainingScrolls()} more {getRemainingScrolls() === 1 ? 'time' : 'times'}...
              </p>
            )}
            {hasCompleted && (
              <p className="text-jax-orange text-sm font-bold tracking-wider uppercase">
                ✅ Unlocked! Scroll to see products
              </p>
            )}
          </div>
        </div>

        {/* SHOP TITLE */}
        <h1 className="title-shop text-4xl md:text-5xl font-bold text-gray-900 mb-12 relative" style={{ margin: '0 2.5rem 2rem' }}>
          SHOP
          <span className="absolute top-1/2 ml-4 w-16 h-0.5 bg-gray-900"></span>
        </h1>

        {/* Product Cards - Card Style */}
        <div 
          ref={productsRef} 
          className={`main bd-grid transition-all duration-1000 ${isLocked ? 'opacity-0 pointer-events-none translate-y-10' : 'opacity-100 translate-y-0'}`}
        >
          {products.map((product, index) => (
            <article 
              key={index}
              className="card"
              style={{ backgroundColor: product.bgColor }}
            >
              <div className="card__img">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="card__name">
                <p>{product.flavor.toUpperCase()}</p>
              </div>
              <div className="card__precis">
                <a href="#" className="card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </a>
                
                <div>
                  <span className="card__preci card__preci--before">{product.oldPrice}</span>
                  <span className="card__preci card__preci--now">{product.price}</span>
                </div>
                <a href="#" className="card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CSS for cards */}
      <style>{`
        .title-shop {
          position: relative;
          margin: 0 2.5rem;
        }
        .title-shop::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 72px;
          height: 2px;
          background-color: #161616;
          margin-left: .25rem;
        }

        .bd-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
          align-items: center;
          gap: 2rem;
          padding: 2rem 0;
        }

        .card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem 2rem;
          border-radius: 1rem;
          overflow: hidden;
          transition: box-shadow 0.5s;
        }

        .card:hover {
          box-shadow: 0 .5rem 1rem #D1D9E6;
        }

        .card__img {
          width: 180px;
          height: auto;
          padding: 3rem 0;
          transition: .5s;
        }

        .card__img img {
          max-width: 100%;
          height: auto;
        }

        .card__name {
          position: absolute;
          left: -25%;
          top: 0;
          width: 3.5rem;
          height: 100%;
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          text-align: center;
          background-color: #161616;
          color: #fff;
          font-weight: bold;
          transition: .5s;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.875rem;
          letter-spacing: 0.1em;
        }

        .card:hover .card__name {
          left: 0;
        }

        .card:hover .card__img {
          transform: rotate(30deg);
          margin-left: 3.5rem;
        }

        .card__icon {
          font-size: 1.5rem;
          color: #161616;
          transition: color 0.3s;
        }

        .card__icon:hover {
          color: #FF5151;
        }

        .card__precis {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          transition: .5s;
        }

        .card:hover .card__precis {
          margin-left: 3.5rem;
          padding: 0 1.5rem;
        }

        .card__preci {
          display: block;
          text-align: center;
        }

        .card__preci--before {
          font-size: 0.75rem;
          color: #FF5151;
          margin-bottom: .25rem;
          text-decoration: line-through;
        }

        .card__preci--now {
          font-size: 1rem;
          font-weight: bold;
          color: #161616;
        }

        @media screen and (min-width: 768px) {
          .bd-grid {
            margin-left: 2.5rem;
            margin-right: 2.5rem;
          }
        }

        @media screen and (min-width: 1200px) {
          .bd-grid {
            margin-left: auto;
            margin-right: auto;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductShowcase;