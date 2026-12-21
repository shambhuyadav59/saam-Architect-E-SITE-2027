import React from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const stats = [
    {
      value: '9+',
      unit: 'Years of Practice',
      label: 'Verified Architectural Tenure',
      tone: 'steel',
    },
    {
      value: '100+',
      unit: 'Projects Delivered',
      label: 'Residential, civic, institutional & interiors',
      tone: 'light',
    },
    {
      value: '2',
      unit: 'Countries Served',
      label: 'Nepal & India · Cross-border commissions',
      tone: 'light',
    },
    {
      value: 'In-House',
      unit: '3D Visualization & CAD',
      label: 'Seamless concept-to-construction continuity',
      tone: 'dark',
    },
  ];

  const ethosPillars = [
    {
      num: '01',
      title: 'Climate-Responsive Proportion',
      desc: 'Deep recessed balconies, shaded verandas, cross-ventilation corridors, and solar orientation calibrated for the Terai climate of Janakpur and Northern India.',
    },
    {
      num: '02',
      title: 'Mithila Cultural Continuity',
      desc: 'Translating the symmetry, courtyard hospitality, warm limestone tones, and crafted thresholds of Mithila heritage into restrained contemporary architecture.',
    },
    {
      num: '03',
      title: 'Structural & Technical Precision',
      desc: 'Every facade proportion is engineered in tandem with RCC structural grids, seismic detailing, and buildable working drawings for zero-ambiguity site execution.',
    },
    {
      num: '04',
      title: 'Material Honesty & Atmosphere',
      desc: 'Curated pairings of natural travertine, hand-laid brick, fluted walnut, bronze accents, and warm indirect lighting that age with quiet dignity.',
    },
  ];

  return (
    <section
      id="about"
      className="relative py-28 md:py-36 bg-[#F5F1EA] text-[#141413] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* Monograph Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between pb-12 mb-16 border-b border-[#141413]/12 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] text-[#4A6FA5] tracking-widest">
                01
              </span>
              <span className="w-6 h-[1px] bg-[#141413]/25" />
              <span className="text-[11px] uppercase font-sans tracking-[0.24em] text-[#6E6A63] font-medium">
                The Studio · Practice Profile
              </span>
            </div>
            <h2
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.015em] text-[#141413] leading-[1.06]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Architecture rooted in heritage,
              <br />
              drawn for today.
            </h2>
          </div>

          <p className="text-xs font-sans tracking-[0.16em] text-[#6E6A63] uppercase md:text-right max-w-xs leading-relaxed">
            Pidari Chowk, Janakpurdham, Nepal
            <span className="block text-[#4A6FA5] mt-1">
              Serving Commissions Across Nepal & India
            </span>
          </p>
        </motion.div>

        {/* 2-Column Editorial Monograph Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Architectural Plate + Principal Attribution */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="group overflow-hidden bg-[#E9E4DA]">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/assets/portfolio/classical-contemporary-hero.jpg"
                  alt="SAAM Architect Signature Neo-Classical Contemporary Residence"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Clean Architectural Attribution Bar (No Cliché Callout Borders) */}
            <div className="pt-5 border-t border-[#141413]/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-white p-1 ring-1 ring-[#141413]/15 flex-shrink-0 overflow-hidden">
                  <img
                    src="/assets/portfolio/saam-logo-medallion.png"
                    alt="SAAM Architect Monogram"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#141413]">
                    Shambhu Yadav
                  </p>
                  <p className="text-[11px] font-sans uppercase tracking-[0.16em] text-[#6E6A63] mt-0.5">
                    Founder & Principal Architect
                  </p>
                </div>
              </div>
              <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-sans text-[#6E6A63]">
                <MapPin className="w-3.5 h-3.5 text-[#4A6FA5]" />
                Janakpurdham
              </span>
            </div>

            <blockquote className="pt-4 border-t border-[#141413]/10">
              <p className="font-serif italic text-xl text-[#141413] leading-relaxed">
                “A building should belong to its climate before it belongs to a trend.”
              </p>
              <footer className="text-[10px] font-sans uppercase tracking-[0.24em] text-[#6E6A63] mt-2">
                Design Ethos · Monograph Plate 04
              </footer>
            </blockquote>
          </motion.div>

          {/* Right Column: Narrative & 4 Ethos Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col space-y-10"
          >
            <div className="space-y-6 text-[#35332F] text-base font-sans leading-[1.8] max-w-2xl">
              <p className="font-serif text-2xl sm:text-[28px] text-[#141413] font-normal italic leading-[1.38]">
                “Every building begins as a dialogue between climate, proportion, structural honesty, and the enduring aspirations of the people who inhabit it.”
              </p>

              <p>
                <strong className="text-[#141413] font-semibold">SAAM Architect Pvt. Ltd.</strong> is a founder-led architectural practice headed by Principal Architect{' '}
                <strong className="text-[#141413] font-semibold">Shambhu Yadav</strong>, shaping neo-classical and contemporary residences, residential townships, healthcare landmarks, sacred precincts, and tailored interiors across Nepal and India.
              </p>

              <p>
                By uniting conceptual architecture, AutoCAD technical drafting, seismic ETABS structural coordination, and in-house photorealistic 3D visualization under one roof, we maintain unbroken authorship from earliest site study through final site handover.
              </p>
            </div>

            {/* 4 Pillars of Architectural Ethos (Matches Monograph Page 4) */}
            <div className="pt-8 border-t border-[#141413]/12">
              <span className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#4A6FA5] font-semibold block mb-6">
                Shaped by Light, Proportion, and Place
              </span>
              <div className="divide-y divide-[#141413]/10">
                {ethosPillars.map((pillar) => (
                  <div
                    key={pillar.num}
                    className="py-5 first:pt-0 grid grid-cols-12 gap-4 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#9E7E2D] tabular-nums">
                      {pillar.num}
                    </span>
                    <div className="col-span-10 sm:col-span-11 space-y-1.5">
                      <h3 className="font-sans text-sm font-semibold tracking-wide text-[#141413]">
                        {pillar.title}
                      </h3>
                      <p className="text-[13.5px] font-sans text-[#5A564F] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Studio Scale & Discipline 4-Block Architectural Matrix (Directly Echoing Monograph Page 3) */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, idx) => (
            <div
              key={idx}
              className={`p-8 flex flex-col justify-between min-h-[190px] transition-transform duration-300 hover:-translate-y-0.5 ${
                s.tone === 'steel'
                  ? 'bg-[#4A6FA5] text-[#F7F4EF]'
                  : s.tone === 'dark'
                  ? 'bg-[#141413] text-[#F7F4EF]'
                  : 'bg-white border border-[#141413]/10 text-[#141413]'
              }`}
            >
              <span
                className={`font-serif text-5xl font-light tracking-tight tabular-nums ${
                  s.tone === 'dark' ? 'text-[#C9A84C]' : ''
                }`}
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {s.value}
              </span>

              <div className="mt-8">
                <span
                  className={`font-sans text-[11px] uppercase tracking-[0.2em] font-semibold block ${
                    s.tone === 'steel'
                      ? 'text-white'
                      : s.tone === 'dark'
                      ? 'text-[#F7F4EF]'
                      : 'text-[#4A6FA5]'
                  }`}
                >
                  {s.unit}
                </span>
                <p
                  className={`text-xs font-sans mt-1.5 leading-relaxed ${
                    s.tone === 'steel'
                      ? 'text-white/80'
                      : s.tone === 'dark'
                      ? 'text-[#9A948A]'
                      : 'text-[#6E6A63]'
                  }`}
                >
                  {s.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
