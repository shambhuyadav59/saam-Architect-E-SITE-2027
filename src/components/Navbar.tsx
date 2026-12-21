import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { Menu, X, ArrowUpRight, Calendar } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenScheduleModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenScheduleModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Strict 5 crisp, single-word luxury nav links
  const navLinks = [
    { id: 'about', label: 'Studio' },
    { id: 'projects', label: 'Works' },
    { id: 'services', label: 'Disciplines' },
    { id: 'process', label: 'Process' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0C0C0B]/92 backdrop-blur-xl border-b border-white/[0.08] py-3.5'
            : 'bg-gradient-to-b from-[#0C0C0B]/85 via-[#0C0C0B]/35 to-transparent py-6'
        }`}
      >
        {/* Ultra-thin Champagne Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="absolute top-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#4A6FA5] via-[#C9A84C] to-[#F5F1EA] pointer-events-none"
        />

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: High-Craft Architectural Wordmark */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="flex items-center text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A84C] cursor-pointer"
            aria-label="SAAM Architect Home"
          >
            <BrandLogo size={isScrolled ? 'sm' : 'md'} variant="header" />
          </button>

          {/* Zone 2: Minimal Single-Row Editorial Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-10"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-2 text-[11px] uppercase tracking-[0.22em] font-sans transition-colors duration-300 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-[#F7F4EF] font-medium'
                      : 'text-[#F7F4EF]/65 hover:text-[#F7F4EF]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-hairline"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C9A84C]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Refined Primary Action */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenScheduleModal}
              title="Studio Schedule Desk"
              aria-label="Open Studio Schedule Desk"
              className="p-2.5 text-[#8E8980] hover:text-[#C9A84C] transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleLinkClick('book')}
              className="btn-gold-shimmer px-6 py-2.5 bg-[#C9A84C] hover:bg-[#D7B862] text-[#0C0C0B] font-sans font-medium text-[11px] uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => handleLinkClick('book')}
              className="px-4 py-2 bg-[#C9A84C] text-[#0C0C0B] font-sans font-semibold text-[10px] uppercase tracking-[0.18em] cursor-pointer"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#F7F4EF] hover:text-[#C9A84C] focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Architectural Overlay Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0C0C0B]/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 lg:hidden"
          >
            <div className="flex flex-col space-y-5">
              <span className="text-[10px] uppercase font-sans tracking-[0.28em] text-[#C9A84C]">
                Directory
              </span>
              {[
                { id: 'hero', label: 'Overview' },
                ...navLinks,
              ].map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left font-serif text-3xl font-light tracking-wide text-[#F7F4EF] hover:text-[#C9A84C] transition-colors flex items-baseline justify-between border-b border-white/10 pb-3 cursor-pointer"
                >
                  <span>{link.label}</span>
                  <span className="text-[11px] font-mono text-[#8E8980] tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenScheduleModal();
                }}
                className="text-left text-xs uppercase tracking-[0.22em] text-[#8E8980] hover:text-[#C9A84C] flex items-center gap-2.5 pt-3 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#4A6FA5]" />
                <span>Studio Desk Schedule</span>
              </button>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="text-xs text-[#8E8980] font-sans space-y-1">
                <p className="text-[#F7F4EF]">Pidari Chowk, Janakpurdham, Nepal</p>
                <p>+977 9851213911 · architectsaam@gmail.com</p>
              </div>
              <button
                onClick={() => handleLinkClick('book')}
                className="w-full py-4 bg-[#C9A84C] text-[#0C0C0B] font-sans font-semibold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
