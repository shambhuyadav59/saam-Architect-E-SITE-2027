import React, { useState, useEffect } from 'react';
import { MessageSquare, Calendar, ArrowUpRight } from 'lucide-react';

interface FloatingElementsProps {
  onBookClick: () => void;
}

export const FloatingElements: React.FC<FloatingElementsProps> = ({ onBookClick }) => {
  const [showScrollToBook, setShowScrollToBook] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const scrolled = window.scrollY / scrollHeight;
        setShowScrollToBook(scrolled > 0.55);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Subtle Architectural Scroll-to-Book Control */}
      <div
        className={`fixed bottom-6 left-6 z-40 transition-all duration-500 ease-out hidden sm:block ${
          showScrollToBook
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <button
          onClick={onBookClick}
          className="glass-panel px-4 py-3 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F7F4EF] hover:text-[#C9A84C] hover:border-[#C9A84C]/60 transition-all flex items-center gap-2.5 shadow-2xl cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
          <span>Book Consultation</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#9BB5DA]" />
        </button>
      </div>

      {/* WhatsApp Direct Studio FAB */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/9779851213911?text=Hello%20SAAM%20Architect,%20I%20would%20like%20to%20inquire%20about%20an%20architectural%20commission."
          target="_blank"
          rel="noopener noreferrer"
          title="Direct WhatsApp with SAAM Architect Studio"
          aria-label="Chat on WhatsApp with SAAM Architect"
          className="group relative flex items-center justify-center w-12 h-12 bg-[#0C0C0B]/95 border border-[#C9A84C]/45 hover:border-[#25D366] text-[#F7F4EF] hover:bg-[#128C7E] shadow-2xl transition-all duration-300 cursor-pointer"
        >
          <MessageSquare className="w-5 h-5" />

          <span className="absolute right-14 top-1/2 -translate-y-1/2 px-3.5 py-2 bg-[#0C0C0B]/95 backdrop-blur-md border border-white/15 text-[#F7F4EF] text-[10px] font-sans uppercase tracking-[0.2em] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
            WhatsApp · +977 9851213911
          </span>
        </a>
      </div>
    </>
  );
};
