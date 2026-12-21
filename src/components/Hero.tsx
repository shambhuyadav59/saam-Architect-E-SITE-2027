import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown, FileDown } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

const HERO_SLIDES = [
  {
    plate: '01',
    kicker: 'Architectural Monograph · Edition 2026',
    title: 'Designing Dreams.\nBuilding Legacies.',
    sub: 'Architecture, interior design, seismic structural coordination, and photometric 3D visualization—serving commissions across Nepal and India.',
    image: '/assets/portfolio/hero-urban-dusk.jpg',
    caption: 'Contemporary Urban Residence · Dusk Elevation',
    location: 'Janakpurdham, Nepal',
  },
  {
    plate: '02',
    kicker: 'Signature Work · Neo-Classical Residence',
    title: 'Architecture Rooted in Heritage,\nDrawn for Today.',
    sub: 'A founder-led practice shaping neo-classical and contemporary residences, townships, civic landmarks, and tailored interiors with deep respect for Mithila culture.',
    image: '/assets/portfolio/neoclassical-monsoon.jpg',
    caption: 'Neo-Classical Residence · Monsoon Twilight',
    location: 'Janakpur Region, Nepal',
  },
  {
    plate: '03',
    kicker: 'Project 02 · Residential Architecture',
    title: 'Shaped by Light,\nProportion, and Place.',
    sub: 'Balancing classical cornice symmetry with tactile terracotta brick piers, deep recessed glazing, and cantilevered bays calibrated for the Terai climate.',
    image: '/assets/portfolio/baeriya-residence.jpg',
    caption: 'Baeriya Private Residence · Forecourt Arrival',
    location: 'Aurhi Nagarpalika, Mahottari',
  },
];

export const Hero: React.FC<HeroProps> = ({ onBookClick, onExploreClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#0C0C0B]">
      {/* Cinematic Architectural Backdrop Stack */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.plate}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={s.image}
            alt={s.caption}
            className={`w-full h-full object-cover object-center filter brightness-[0.44] contrast-[1.06] transition-transform duration-[9000ms] ease-out ${
              idx === currentSlide ? 'scale-[1.06]' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0B] via-[#0C0C0B]/40 to-[#0C0C0B]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0B]/92 via-[#0C0C0B]/45 to-transparent" />
        </div>
      ))}

      {/* Top breathing room below fixed header */}
      <div className="pt-28" />

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full my-auto py-12">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.plate}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Quiet Architectural Kicker */}
              <div className="inline-flex items-center gap-3.5 mb-7">
                <span className="w-10 h-[1px] bg-[#C9A84C]/80" />
                <span className="text-[11px] uppercase font-sans tracking-[0.28em] text-[#C9A84C] font-medium">
                  {slide.kicker}
                </span>
              </div>

              {/* Sculptural Display Headline */}
              <h1
                className="font-serif font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[1.03] tracking-[-0.01em] text-[#F7F4EF] mb-7 whitespace-pre-line"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {slide.title}
              </h1>

              {/* Editorial Lead Prose */}
              <p className="text-base sm:text-lg text-[#F7F4EF]/78 font-sans font-light max-w-xl mb-11 leading-[1.75]">
                {slide.sub}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Single Dominant Primary CTA + Quiet Secondary Links */}
          <div className="flex flex-wrap items-center gap-6">
            <button
              onClick={onBookClick}
              className="btn-gold-shimmer px-9 py-4 bg-[#C9A84C] hover:bg-[#D7B862] text-[#0C0C0B] font-sans font-semibold text-xs uppercase tracking-[0.22em] transition-all duration-300 flex items-center gap-3 cursor-pointer"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreClick}
              className="group py-3 text-xs uppercase font-sans tracking-[0.22em] text-[#F7F4EF]/85 hover:text-[#C9A84C] transition-colors flex items-center gap-2.5 cursor-pointer border-b border-white/25 hover:border-[#C9A84C]"
            >
              <span>Explore Selected Works</span>
            </button>

            <a
              href="/assets/aistudio/SAAM_Architect_Portfolio_2026_Print_144fa9e1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 text-xs uppercase font-sans tracking-[0.2em] text-[#9A948A] hover:text-[#F7F4EF] transition-colors flex items-center gap-2"
            >
              <FileDown className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>2026 Monograph</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Index Rail */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-white/10 pt-6">
        <div className="flex items-baseline gap-5">
          <span className="font-mono text-xs text-[#C9A84C] tabular-nums">
            {slide.plate} / 0{HERO_SLIDES.length}
          </span>
          <div>
            <p className="font-serif text-lg text-[#F7F4EF] leading-snug">
              {slide.caption}
            </p>
            <p className="text-[11px] font-sans uppercase tracking-[0.18em] text-[#8E8980] mt-0.5">
              {slide.location}
            </p>
          </div>
        </div>

        {/* Minimal Slide Track Indicators */}
        <div className="flex items-center gap-2.5">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.plate}
              onClick={() => setCurrentSlide(i)}
              aria-label={`View featured plate ${s.plate}`}
              className={`h-[2px] transition-all duration-500 cursor-pointer ${
                i === currentSlide
                  ? 'w-12 bg-[#C9A84C]'
                  : 'w-5 bg-white/25 hover:bg-white/55'
              }`}
            />
          ))}
        </div>

        {/* Quiet Scroll Cue */}
        <button
          onClick={onExploreClick}
          className="hidden md:flex items-center gap-3 text-[11px] uppercase font-sans tracking-[0.24em] text-[#8E8980] hover:text-[#F7F4EF] transition-colors group cursor-pointer"
        >
          <span>Scroll</span>
          <ChevronDown className="w-4 h-4 text-[#C9A84C] group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
};
