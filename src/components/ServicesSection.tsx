import React from 'react';
import { motion } from 'motion/react';
import { STUDIO_ENGAGEMENTS } from '../data/services';
import { ArrowUpRight } from 'lucide-react';

interface ServicesSectionProps {
  onSelectEngagement: (engagementTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectEngagement,
}) => {
  return (
    <section
      id="services"
      className="py-28 md:py-36 bg-[#F5F1EA] text-[#141413] relative"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between pb-12 mb-14 border-b border-[#141413]/12 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] text-[#4A6FA5] tracking-widest">
                03
              </span>
              <span className="w-6 h-[1px] bg-[#141413]/25" />
              <span className="text-[11px] uppercase font-sans tracking-[0.24em] text-[#6E6A63] font-medium">
                Full-Lifecycle Practice
              </span>
            </div>
            <h2
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.015em] text-[#141413]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Disciplines & Services
            </h2>
          </div>

          <p className="text-sm font-sans text-[#5A564F] max-w-md leading-relaxed">
            Six tightly coordinated disciplines ensuring design vision remains intact from the earliest site study through final site handover.
          </p>
        </motion.div>

        {/* Monograph Page-5 Inspired 3x2 Architectural Discipline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STUDIO_ENGAGEMENTS.map((service, idx) => {
            const isSteel = !!service.featured;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group p-8 sm:p-9 border transition-all duration-350 flex flex-col justify-between ${
                  isSteel
                    ? 'bg-[#4A6FA5] border-[#4A6FA5] text-[#F7F4EF]'
                    : 'bg-white border-[#141413]/10 hover:border-[#141413]/35 text-[#141413]'
                }`}
              >
                <div>
                  {/* Index + Discipline Kicker */}
                  <div className="flex items-baseline justify-between gap-4 mb-6">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSteel ? 'text-white/80' : 'text-[#9E7E2D]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-sans tracking-[0.16em] text-right ${
                        isSteel ? 'text-white/75' : 'text-[#4A6FA5]'
                      }`}
                    >
                      {service.kicker}
                    </span>
                  </div>

                  {/* Discipline Title */}
                  <h3
                    className={`font-serif text-3xl font-normal tracking-tight leading-snug ${
                      isSteel ? 'text-white' : 'text-[#141413]'
                    }`}
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    {service.title}
                  </h3>

                  {/* Editorial Description */}
                  <p
                    className={`text-[13.5px] font-sans leading-[1.7] mt-4 mb-6 ${
                      isSteel ? 'text-white/88' : 'text-[#5A564F]'
                    }`}
                  >
                    {service.description}
                  </p>

                  {/* Baseline Fee Tier */}
                  <div
                    className={`py-4 border-t border-b mb-6 ${
                      isSteel ? 'border-white/20' : 'border-[#141413]/10'
                    }`}
                  >
                    <span
                      className={`font-serif text-xl font-medium block ${
                        isSteel ? 'text-white' : 'text-[#141413]'
                      }`}
                    >
                      {service.startingPrice}
                    </span>
                    <span
                      className={`text-[11px] font-sans ${
                        isSteel ? 'text-white/75' : 'text-[#7A756D]'
                      }`}
                    >
                      {service.currencyLabel}
                    </span>
                  </div>

                  {/* Clean Deliverable List (No Decorative Icons per Line) */}
                  <ul className="space-y-2 mb-8">
                    {service.deliverables.map((item, dIdx) => (
                      <li
                        key={dIdx}
                        className={`text-xs font-sans flex items-baseline gap-2.5 leading-relaxed ${
                          isSteel ? 'text-white/90' : 'text-[#3F3D39]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={isSteel ? 'text-[#DFC378]' : 'text-[#4A6FA5]'}
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Crisp Architectural CTA */}
                <button
                  onClick={() => onSelectEngagement(service.title)}
                  className={`w-full py-3.5 px-5 text-[11px] uppercase font-sans tracking-[0.2em] font-semibold transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isSteel
                      ? 'bg-[#0C0C0B] text-[#F7F4EF] hover:bg-[#C9A84C] hover:text-[#0C0C0B]'
                      : 'bg-[#141413] text-[#F7F4EF] hover:bg-[#4A6FA5]'
                  }`}
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
