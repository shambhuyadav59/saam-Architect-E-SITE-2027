import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { PROJECTS } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight, Sun, Moon } from 'lucide-react';

interface ProjectsSectionProps {
  onBookForProject: (projectName: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onBookForProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [dayDuskSplit, setDayDuskSplit] = useState<number>(52);

  const categories = [
    'All',
    'Residential',
    'Masterplanning',
    'Interior',
    'Commercial',
    'Civic & Sacred',
    'Visualization',
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-28 md:py-36 bg-[#0C0C0B] text-[#F7F4EF] relative"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] text-[#C9A84C] tracking-widest">
                02
              </span>
              <span className="w-6 h-[1px] bg-white/25" />
              <span className="text-[11px] uppercase font-sans tracking-[0.24em] text-[#9A948A] font-medium">
                Curated Monograph Directory · 2026
              </span>
            </div>
            <h2
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.015em] text-[#F7F4EF]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Selected Works
            </h2>
          </div>

          <p className="text-sm font-sans font-light text-[#9A948A] max-w-md leading-relaxed">
            Masterplanning, private residences, interiors, commercial showrooms, hospitals, academic campuses, and sacred architecture across Nepal and India.
          </p>
        </motion.div>

        {/* Minimal Architectural Filter Tabs */}
        <div className="flex items-center gap-6 overflow-x-auto pb-4 mb-12 border-b border-white/10">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative pb-3 text-[11px] uppercase tracking-[0.2em] font-sans transition-colors duration-250 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-[#C9A84C] font-semibold'
                    : 'text-[#8E8980] hover:text-[#F7F4EF]'
                }`}
              >
                {cat}
                {active && (
                  <motion.span
                    layoutId="project-filter-underline"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C9A84C]"
                  />
                )}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-[11px] text-[#8E8980] tabular-nums hidden md:inline whitespace-nowrap">
            {String(filteredProjects.length).padStart(2, '0')} Plates
          </span>
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProjects.map((project, idx) => {
            const isFeatured =
              selectedCategory === 'All' && (idx === 0 || idx === 6);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                data-cursor="view"
                onClick={() => setSelectedProject(project)}
                className={`group/project relative cursor-pointer flex flex-col justify-between ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Frameless Full-Bleed Architectural Plate */}
                <div
                  className={`relative overflow-hidden bg-[#141413] ${
                    isFeatured ? 'aspect-[16/9]' : 'aspect-[16/11]'
                  }`}
                >
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover filter brightness-[0.9] contrast-[1.04] transition-transform duration-700 ease-out group-hover/project:scale-[1.04] group-hover/project:brightness-100"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0B]/70 via-transparent to-transparent opacity-60 group-hover/project:opacity-35 transition-opacity duration-500" />

                  <div className="absolute bottom-4 right-4 opacity-0 translate-y-1 group-hover/project:opacity-100 group-hover/project:translate-y-0 transition-all duration-300 w-10 h-10 bg-[#C9A84C] text-[#0C0C0B] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Clean Editorial Caption Below Image (No Boxed Card Clutter) */}
                <div className="pt-5 pb-4 border-b border-white/10 group-hover/project:border-[#C9A84C]/50 transition-colors flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-sans text-[#8E8980] tracking-[0.12em] mb-2">
                      <span className="font-mono text-[#C9A84C]">
                        {project.monographCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#9BB5DA]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3
                      className="font-serif text-2xl sm:text-[28px] text-[#F7F4EF] font-normal tracking-tight group-hover/project:text-[#C9A84C] transition-colors duration-300 leading-snug"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    >
                      {project.title}
                    </h3>

                    <p className="text-[13px] font-sans font-light text-[#9A948A] mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 flex items-center justify-between gap-2 text-[11px] font-sans text-[#8E8980]">
                    <span className="truncate">{project.location}</span>
                    <span className="text-[#F7F4EF]/80 group-hover/project:text-[#C9A84C] uppercase tracking-[0.18em] transition-colors whitespace-nowrap">
                      Inspect ({project.gallery.length})
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Day-to-Dusk Architectural Study (Page 11 Feature) */}
        <div className="mt-24 pt-20 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[11px] uppercase font-sans tracking-[0.24em] text-[#C9A84C] font-medium block">
                Daylight & Lighting Architecture · Janakpur Heritage Context
              </span>
              <h3
                className="font-serif text-3xl sm:text-5xl text-[#F7F4EF] font-normal leading-[1.08]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Day-to-Dusk
                <br />
                Architectural Study
              </h3>
              <p className="text-sm font-sans font-light text-[#F7F4EF]/75 leading-[1.8]">
                Positioned within the historic urban fabric of Janakpur framing the{' '}
                <strong className="text-[#F7F4EF] font-medium">Janaki Mandir skyline</strong>, this corner residence performs across two atmospheric registers. Slide below to transition between Terai daylight shading and 2700K dusk wall-grazing illumination.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-5 border-t border-white/10 text-xs font-sans">
                <div>
                  <span className="text-[#9BB5DA] uppercase tracking-[0.18em] font-medium flex items-center gap-1.5 mb-1.5">
                    <Sun className="w-3.5 h-3.5" />
                    Daylight
                  </span>
                  <p className="text-[#8E8980] leading-relaxed">
                    Solar shading · Pergola terrace · Sandstone texture
                  </p>
                </div>
                <div>
                  <span className="text-[#C9A84C] uppercase tracking-[0.18em] font-medium flex items-center gap-1.5 mb-1.5">
                    <Moon className="w-3.5 h-3.5" />
                    Dusk 2700K
                  </span>
                  <p className="text-[#8E8980] leading-relaxed">
                    Layered wall grazers · Cornice glow · Street poise
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <label
                  htmlFor="day-dusk-slider"
                  className="flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.22em] text-[#8E8980] mb-2.5"
                >
                  <span>Daylight</span>
                  <span className="text-[#C9A84C]">Drag to Compare</span>
                  <span>Dusk</span>
                </label>
                <input
                  id="day-dusk-slider"
                  type="range"
                  min={5}
                  max={95}
                  value={dayDuskSplit}
                  onChange={(e) => setDayDuskSplit(Number(e.target.value))}
                  className="w-full accent-[#C9A84C] cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden aspect-[16/9] border border-white/12 bg-[#0A0A09] select-none">
                <img
                  src="/assets/portfolio/janakpur-dusk.jpg"
                  alt="Janakpur Corner Residence Dusk Illumination with Janaki Mandir Skyline"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - dayDuskSplit}% 0 0)` }}
                >
                  <img
                    src="/assets/portfolio/janakpur-day.jpg"
                    alt="Janakpur Corner Residence Daylight Expression with Janaki Mandir Skyline"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className="absolute top-0 bottom-0 w-[1.5px] bg-[#C9A84C] shadow-[0_0_18px_rgba(201,168,76,0.75)] pointer-events-none"
                  style={{ left: `${dayDuskSplit}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0C0C0B] border border-[#C9A84C] text-[#C9A84C] flex items-center justify-center text-xs font-sans shadow-xl">
                    ⇄
                  </div>
                </div>

                <span className="absolute top-4 left-4 px-3 py-1 bg-[#0C0C0B]/80 backdrop-blur-sm text-[10px] font-sans uppercase tracking-[0.2em] text-[#F7F4EF]">
                  01 · Daylight
                </span>
                <span className="absolute top-4 right-4 px-3 py-1 bg-[#0C0C0B]/80 backdrop-blur-sm text-[10px] font-sans uppercase tracking-[0.2em] text-[#C9A84C]">
                  02 · Dusk 2700K
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookForProject={onBookForProject}
      />
    </section>
  );
};
