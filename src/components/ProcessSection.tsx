import React, { useState } from 'react';
import { CLIENT_JOURNEY, TECHNICAL_SHEETS, TechnicalSheet } from '../data/process';
import { Clock, CheckCircle2, ChevronRight, ZoomIn, X } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [zoomedSheet, setZoomedSheet] = useState<TechnicalSheet | null>(null);

  const softwareStack = [
    { name: 'AutoCAD', role: 'Working Drawings' },
    { name: 'SketchUp', role: '3D Massing' },
    { name: 'Lumion', role: 'Visualization' },
    { name: 'ETABS', role: 'Structural Analysis' },
  ];

  return (
    <section id="process" className="py-28 bg-[#111111] text-[#F7F4EF] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[1.5px] bg-[#C9A84C]" />
              <span className="text-xs uppercase font-sans tracking-[0.24em] text-[#C9A84C]">
                04. Delivery Framework
              </span>
            </div>
            <h2
              className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F7F4EF]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              From brief to built form.
            </h2>
          </div>

          <p className="text-sm font-sans tracking-wide text-[#8A8A8A] max-w-md">
            A transparent, milestone-driven architectural workflow that eliminates site guesswork and protects client investment at every phase.
          </p>
        </div>

        {/* Step Navigation Bar (Desktop) */}
        <div className="hidden lg:grid grid-cols-5 gap-3 mb-10 pb-6 border-b border-white/10">
          {CLIENT_JOURNEY.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`text-left p-4 rounded-sm transition-all duration-300 cursor-pointer ${
                activeStep === idx
                  ? 'bg-[#1A1A1A] border-b-2 border-[#C9A84C]'
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              <span className="font-serif text-xs text-[#C9A84C] block mb-1">
                Phase {step.stepNumber}
              </span>
              <span className="font-serif text-lg text-[#F7F4EF] line-clamp-1">
                {step.title}
              </span>
              <span className="text-[11px] font-sans text-[#8A8A8A] block mt-1">
                {step.duration}
              </span>
            </button>
          ))}
        </div>

        {/* Active Stage Highlight Card */}
        <div className="bg-[#161616] border border-[#C9A84C]/25 p-8 sm:p-12 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 font-serif text-9xl text-[#C9A84C] select-none pointer-events-none">
            {CLIENT_JOURNEY[activeStep].stepNumber}
          </div>

          <div className="max-w-3xl relative z-10">
            <div className="flex flex-wrap items-center gap-4 mb-4 text-xs font-sans">
              <span className="uppercase tracking-[0.2em] text-[#C9A84C] font-semibold">
                Phase {CLIENT_JOURNEY[activeStep].stepNumber}
              </span>
              <span className="text-white/20">·</span>
              <span className="flex items-center gap-1.5 text-[#8A8A8A]">
                <Clock className="w-3.5 h-3.5 text-[#4A6FA5]" />
                Duration: <strong className="text-[#F7F4EF]">{CLIENT_JOURNEY[activeStep].duration}</strong>
              </span>
              <span className="text-white/20">·</span>
              <span className="text-[#4A6FA5] uppercase tracking-wider">
                {CLIENT_JOURNEY[activeStep].focus}
              </span>
            </div>

            <h3
              className="font-serif text-3xl sm:text-4xl text-[#F7F4EF] font-medium tracking-tight mb-4"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {CLIENT_JOURNEY[activeStep].title}
            </h3>

            <p className="text-base font-sans text-[#F7F4EF]/85 leading-relaxed mb-8 tracking-wide">
              {CLIENT_JOURNEY[activeStep].description}
            </p>

            <div className="pt-5 border-t border-white/10 space-y-3">
              <span className="text-[11px] uppercase font-sans tracking-[0.2em] text-[#C9A84C] font-semibold block">
                Phase Deliverables
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {CLIENT_JOURNEY[activeStep].keyDeliverables.map((del, dIdx) => (
                  <div
                    key={dIdx}
                    className="flex items-start gap-2 text-xs font-sans text-[#F7F4EF]/90"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4A6FA5] flex-shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Step List */}
        <div className="space-y-3 lg:hidden mb-10">
          {CLIENT_JOURNEY.map((step, idx) => (
            <div
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-5 border transition-all cursor-pointer ${
                activeStep === idx
                  ? 'bg-[#181818] border-[#C9A84C]'
                  : 'bg-[#141414] border-white/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#C9A84C]">
                    Phase {step.stepNumber} · {step.duration}
                  </span>
                  <h4 className="font-serif text-xl text-[#F7F4EF] mt-0.5">
                    {step.title}
                  </h4>
                </div>
                <ChevronRight
                  className={`w-5 h-5 text-[#C9A84C] transition-transform ${
                    activeStep === idx ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Practice Guarantees Strip (Page 6 Bottom) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-t border-b border-white/10 mb-20">
          <div>
            <span className="text-[10px] uppercase font-sans tracking-[0.22em] text-[#C9A84C] font-semibold block mb-1.5">
              Design Continuity
            </span>
            <p className="text-xs font-sans text-[#F7F4EF]/80 leading-relaxed">
              Single studio accountability from concept sketch to construction drawings under Principal Architect Shambhu Yadav.
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-sans tracking-[0.22em] text-[#C9A84C] font-semibold block mb-1.5">
              Technical Rigor
            </span>
            <p className="text-xs font-sans text-[#F7F4EF]/80 leading-relaxed">
              Coordinated AutoCAD, SketchUp, Lumion, and ETABS workflow engineered for seismic-resilient Nepal & India standards.
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-sans tracking-[0.22em] text-[#C9A84C] font-semibold block mb-1.5">
              Regional Fluency
            </span>
            <p className="text-xs font-sans text-[#F7F4EF]/80 leading-relaxed">
              Fluent client and contractor coordination in Nepali, English, Maithili, and Hindi across Janakpur, Mahottari, Bardibas & cross-border sites.
            </p>
          </div>
        </div>

        {/* Drawings & Structural Discipline Showcase (Pages 18 & 19) */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-6 h-[1.5px] bg-[#4A6FA5]" />
                <span className="text-xs uppercase font-sans tracking-[0.24em] text-[#4A6FA5]">
                  Architectural Documentation & Structural Integration
                </span>
              </div>
              <h3
                className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#F7F4EF]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Structural discipline behind every line.
              </h3>
            </div>
            <p className="text-xs font-sans text-[#8A8A8A] max-w-md leading-relaxed">
              Precision drafting, section callouts, waterproof assembly details, and seismic-resilient RCC framing schedules. Select any technical sheet below to inspect at full detail.
            </p>
          </div>

          {/* Blueprint Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNICAL_SHEETS.map((sheet, idx) => (
              <button
                key={sheet.id}
                type="button"
                onClick={() => setZoomedSheet(sheet)}
                className={`group text-left bg-[#161616] border border-white/10 hover:border-[#C9A84C]/55 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer ${
                  idx === 0 || idx === 1 ? 'lg:col-span-3 md:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#0E0E0E] w-full ${
                    idx === 0 || idx === 1 ? 'aspect-[16/8]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={sheet.image}
                    alt={`${sheet.sheetCode} — ${sheet.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors" />
                  <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#111111]/90 border border-[#C9A84C]/40 text-[#C9A84C] text-[11px] font-sans uppercase tracking-widest flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Inspect Sheet</span>
                  </div>
                </div>

                <div className="p-5 space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-sans uppercase tracking-[0.2em] text-[#8A8A8A]">
                    <span className="text-[#C9A84C] font-semibold">
                      {sheet.sheetCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4A6FA5]">{sheet.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sheet.scale}</span>
                  </div>
                  <h4 className="font-serif text-xl text-[#F7F4EF] group-hover:text-[#C9A84C] transition-colors">
                    {sheet.title}
                  </h4>
                  <p className="text-xs font-sans text-[#8A8A8A] leading-relaxed">
                    {sheet.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Technical Software Stack Bar (Page 19) */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 pt-8 border-t border-white/10">
            <div className="col-span-2 lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {softwareStack.map((sw) => (
                <div key={sw.name} className="space-y-1">
                  <span className="font-serif text-xl text-[#F7F4EF] font-semibold block">
                    {sw.name}
                  </span>
                  <span className="text-[11px] font-sans uppercase tracking-wider text-[#8A8A8A]">
                    {sw.role}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-1 lg:border-l lg:border-white/10 lg:pl-6">
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C9A84C] block">
                Languages
              </span>
              <p className="text-xs font-sans text-[#F7F4EF]">
                Nepali · English · Maithili · Hindi
              </p>
            </div>
            <div className="space-y-1 lg:border-l lg:border-white/10 lg:pl-6">
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C9A84C] block">
                Regions Served
              </span>
              <p className="text-xs font-sans text-[#F7F4EF]">
                Janakpur · Mahottari · Bardibas · India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Zoom Technical Blueprint Lightbox */}
      {zoomedSheet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={() => setZoomedSheet(null)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[92vh] bg-[#141414] border border-[#C9A84C]/35 flex flex-col overflow-hidden rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#111111]">
              <div>
                <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C9A84C] font-semibold">
                  {zoomedSheet.sheetCode} · {zoomedSheet.scale}
                </span>
                <h4 className="font-serif text-2xl text-[#F7F4EF]">
                  {zoomedSheet.title}
                </h4>
              </div>
              <button
                onClick={() => setZoomedSheet(null)}
                className="p-2 rounded-full hover:bg-white/10 text-[#8A8A8A] hover:text-white cursor-pointer"
                aria-label="Close technical sheet view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto p-4 sm:p-6 bg-[#0B0B0B] flex-1 flex items-center justify-center">
              <img
                src={zoomedSheet.image}
                alt={zoomedSheet.title}
                className="max-w-full max-h-[72vh] object-contain"
              />
            </div>

            <div className="px-6 py-4 border-t border-white/10 bg-[#141414] text-xs font-sans text-[#8A8A8A]">
              {zoomedSheet.summary}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
