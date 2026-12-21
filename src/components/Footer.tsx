import React from 'react';
import { BrandLogo } from './BrandLogo';
import { MapPin, Phone, Mail, ArrowUp, ArrowUpRight, FileDown } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenScheduleModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenScheduleModal,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090908] text-[#F7F4EF] pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 pb-16 border-b border-white/10">
          {/* Column 1: Signature Wordmark & Practice Summary */}
          <div className="md:col-span-5 space-y-6">
            <BrandLogo size="lg" variant="full" showTagline={true} />
            <p className="text-[13px] font-sans font-light text-[#8E8980] leading-[1.8] max-w-sm">
              Led by Founder & Principal Architect{' '}
              <strong className="text-[#F7F4EF] font-medium">Shambhu Yadav</strong>, SAAM Architect Pvt. Ltd. delivers neo-classical and contemporary residences, residential townships, hospitals, academic campuses, sacred precincts, and bespoke interiors across Nepal and India.
            </p>
            <a
              href="/assets/aistudio/SAAM_Architect_Portfolio_2026_Print_144fa9e1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-[11px] font-sans uppercase tracking-[0.22em] text-[#C9A84C] hover:text-[#F7F4EF] transition-colors pt-1"
            >
              <FileDown className="w-4 h-4" />
              <span>Download 2026 Architectural Monograph</span>
            </a>
          </div>

          {/* Column 2: Directory */}
          <div className="md:col-span-3 space-y-5">
            <span className="text-[10px] uppercase font-sans tracking-[0.26em] text-[#C9A84C] font-medium block">
              Practice Directory
            </span>
            <ul className="space-y-3 text-[13px] font-sans font-light text-[#8E8980]">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#F7F4EF] transition-colors cursor-pointer"
                >
                  Practice Profile & Ethos
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('projects')}
                  className="hover:text-[#F7F4EF] transition-colors cursor-pointer"
                >
                  Selected Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#F7F4EF] transition-colors cursor-pointer"
                >
                  Disciplines & Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('process')}
                  className="hover:text-[#F7F4EF] transition-colors cursor-pointer"
                >
                  Delivery & Technical Sheets
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('book')}
                  className="hover:text-[#C9A84C] transition-colors cursor-pointer inline-flex items-center gap-1.5 font-medium text-[#F7F4EF]"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A84C]" />
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenScheduleModal}
                  className="hover:text-[#C9A84C] transition-colors cursor-pointer text-[#9BB5DA]"
                >
                  Studio Management Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Atelier Coordinates */}
          <div className="md:col-span-4 space-y-5">
            <span className="text-[10px] uppercase font-sans tracking-[0.26em] text-[#C9A84C] font-medium block">
              Janakpurdham Atelier
            </span>
            <div className="space-y-3.5 text-[13px] font-sans font-light text-[#8E8980]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#4A6FA5] flex-shrink-0 mt-0.5" />
                <span>Pidari Chowk, Janakpurdham 45600, Madhesh Province, Nepal</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                <a
                  href="tel:+9779851213911"
                  className="hover:text-[#F7F4EF] transition-colors tabular-nums"
                >
                  +977 9851213911
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#4A6FA5] flex-shrink-0" />
                <a
                  href="mailto:architectsaam@gmail.com"
                  className="hover:text-[#F7F4EF] transition-colors"
                >
                  architectsaam@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-1.5">
              <span className="text-[10px] uppercase font-sans tracking-[0.22em] text-[#8E8980] block">
                Regions & Languages
              </span>
              <p className="text-xs font-sans text-[#F7F4EF]/85">
                Janakpur · Mahottari · Bardibas · Kathmandu · India
              </p>
              <p className="text-[11px] font-sans text-[#8E8980]">
                Nepali · English · Maithili · Hindi
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Return Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#8E8980]">
          <p>
            © 2026 SAAM Architect Pvt. Ltd. ·{' '}
            <a
              href="https://saamarchitect.com.np"
              className="hover:text-[#C9A84C] transition-colors"
            >
              saamarchitect.com.np
            </a>
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#C9A84C] transition-colors cursor-pointer group"
          >
            <span className="uppercase tracking-[0.22em] text-[10px]">Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
