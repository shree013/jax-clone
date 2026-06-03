import { useEffect, useRef } from 'react';

const useTripleClick = () => {
  const clickCount = useRef(0);
  const timer = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      const heroSection = document.getElementById('hero');
      
      // Don't count clicks on landing page
      if (heroSection && heroSection.contains(e.target)) {
        return;
      }

      clickCount.current += 1;

      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        clickCount.current = 0;
      }, 1000);

      if (clickCount.current === 3) {
        clickCount.current = 0;
        clearTimeout(timer.current);
        
        const hero = document.getElementById('hero');
        if (hero) {
          hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // DISPATCH RESET EVENT for ProductShowcase
        window.dispatchEvent(new CustomEvent('resetProductScroll'));
      }
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
      clearTimeout(timer.current);
    };
  }, []);
};

export default useTripleClick;