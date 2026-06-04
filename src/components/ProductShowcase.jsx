import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import productCurls from '../assets/images/product-curls.png';
import productMax from '../assets/images/product-max.png';
import productOriginal from '../assets/images/product-original.png';

gsap.registerPlugin(ScrollTrigger);

const products = [
  { name: "Puffed Curls", flavor: "Cheddar Cheese", image: productCurls, bgColor: "#E3F8FF", price: "$3.99", oldPrice: "$4.99" },
  { name: "Jax Max",      flavor: "Hot & Crunchy",  image: productMax,     bgColor: "#DCFAFB", price: "$3.99", oldPrice: "$4.99" },
  { name: "Original",     flavor: "Real Cheese",    image: productOriginal,bgColor: "#FFE8DF", price: "$3.49", oldPrice: "$3.99" },
];

const ProductShowcase = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const productsRef = useRef(null);
  const [toast, setToast] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 50, opacity: 0, duration: 0.8, ease: 'power3.out',
      });
      gsap.from(productsRef.current.children, {
        scrollTrigger: { trigger: productsRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        y: 80, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const addToCart = (name) => {
    setToast(`${name} added to cart! 🛒`);
    setTimeout(() => setToast(null), 2200);
  };

  const toggleWishlist = (name) => {
    setWishlist(prev =>
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  return (
    <section ref={sectionRef} id="flavors" className="relative py-24 lg:py-32 overflow-hidden" style={{ minHeight: '100vh', backgroundColor: '#fff' }}>

      {/* Toast */}
      <div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[999] transition-all duration-300 pointer-events-none"
        style={{ opacity: toast ? 1 : 0, transform: `translateX(-50%) translateY(${toast ? '0' : '20px'})` }}
      >
        <div className="bg-black text-white px-6 py-3 rounded-full font-bold text-sm tracking-wider shadow-2xl">
          {toast}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16 lg:mb-20">
          <h2
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight"
            style={{ fontFamily: "Impact, 'Arial Black', sans-serif", color: '#FF6B00' }}
          >
            Our Flavors
          </h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-sm mt-4">Three ways to crunch. Pick your obsession.</p>
        </div>

        {/* Shop label */}
        <h3 className="title-shop text-4xl md:text-5xl font-bold text-gray-900 mb-12" style={{ margin: '0 2.5rem 2rem' }}>
          SHOP
        </h3>

        {/* Product Cards */}
        <div ref={productsRef} className="bd-grid">
          {products.map((product) => (
            <article key={product.name} className="card" style={{ backgroundColor: product.bgColor }}>
              <div className="card__img">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="card__name"><p>{product.flavor.toUpperCase()}</p></div>
              <div className="card__precis">
                {/* Wishlist */}
                <button className="card__icon" onClick={() => toggleWishlist(product.name)} aria-label="Wishlist">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                    fill={wishlist.includes(product.name) ? '#FF5151' : 'none'}
                    stroke={wishlist.includes(product.name) ? '#FF5151' : 'currentColor'}
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
                <div>
                  <span className="card__preci card__preci--before">{product.oldPrice}</span>
                  <span className="card__preci card__preci--now">{product.price}</span>
                </div>
                {/* Add to cart */}
                <button className="card__icon" onClick={() => addToCart(product.name)} aria-label="Add to cart">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .title-shop { position: relative; margin: 0 2.5rem; }
        .title-shop::after { content: ''; position: absolute; top: 50%; width: 72px; height: 2px; background-color: #161616; margin-left: .25rem; }
        .bd-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); max-width: 1200px; margin: 0 auto; gap: 2rem; padding: 2rem 0; }
        .card { position: relative; display: flex; flex-direction: column; align-items: center; padding: 1.5rem 2rem; border-radius: 1rem; overflow: hidden; transition: box-shadow 0.4s, transform 0.3s; cursor: pointer; }
        .card:hover { box-shadow: 0 .5rem 2rem rgba(0,0,0,0.12); transform: translateY(-6px); }
        .card__img { width: 180px; height: auto; padding: 3rem 0; transition: .5s; }
        .card__img img { max-width: 100%; height: auto; }
        .card__name { position: absolute; left: -25%; top: 0; width: 3.5rem; height: 100%; writing-mode: vertical-rl; transform: rotate(180deg); text-align: center; background-color: #161616; color: #fff; font-weight: bold; transition: .5s; display: flex; align-items: center; justify-content: center; font-size: 0.875rem; letter-spacing: 0.1em; }
        .card:hover .card__name { left: 0; }
        .card:hover .card__img { transform: rotate(30deg); margin-left: 3.5rem; }
        .card__icon { font-size: 1.5rem; color: #161616; transition: color 0.3s, transform 0.2s; background: none; border: none; cursor: pointer; padding: 4px; }
        .card__icon:hover { color: #FF5151; transform: scale(1.2); }
        .card__precis { width: 100%; display: flex; justify-content: space-between; align-items: flex-end; transition: .5s; }
        .card:hover .card__precis { margin-left: 3.5rem; padding: 0 1.5rem; }
        .card__preci { display: block; text-align: center; }
        .card__preci--before { font-size: 0.75rem; color: #FF5151; margin-bottom: .25rem; text-decoration: line-through; }
        .card__preci--now { font-size: 1rem; font-weight: bold; color: #161616; }
        @media (min-width: 768px) { .bd-grid { margin-left: 2.5rem; margin-right: 2.5rem; } }
        @media (min-width: 1200px) { .bd-grid { margin-left: auto; margin-right: auto; } }
      `}</style>
    </section>
  );
};

export default ProductShowcase;
