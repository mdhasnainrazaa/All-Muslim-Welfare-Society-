import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full bg-[#19A77A] hover:bg-[#148E67] text-white shadow-[0_10px_28px_rgba(11,37,29,0.32)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-white/20 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#19A77A] focus-visible:ring-offset-2"
    >
      <ArrowUp className="w-5 h-5 text-white" />
    </button>
  );
};

export default BackToTop;
