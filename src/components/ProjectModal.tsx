import React, { useState } from 'react';
import { Project } from '../types';
import { X, MapPin, ChevronLeft, ChevronRight, Layers } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onBookForProject: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onBookForProject,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const safeIndex = activeImageIndex < project.gallery.length ? activeImageIndex : 0;
  const currentImage = project.gallery[safeIndex] || project.heroImage;
  const currentCaption = project.galleryCaptions?.[safeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#141414] border border-[#C9A84C]/30 text-[#F7F4EF] shadow-2xl rounded-sm flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#141414]/95 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-3 text-xs font-sans">
            <span className="uppercase tracking-[0.22em] text-[#C9A84C] font-semibold">
              {project.monographCode}
            </span>
            <span className="text-white/20">·</span>
            <span className="uppercase tracking-widest text-[#8A8A8A]">
              {project.category}
            </span>
            <span className="text-white/20">·</span>
            <span className="text-[#8A8A8A]">{project.year}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#8A8A8A] hover:text-[#F7F4EF] transition-colors cursor-pointer"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Main Title & Unboxed Metadata */}
          <div>
            <h3
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#F7F4EF]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {project.title}
            </h3>
            <p className="font-serif italic text-lg text-[#C9A84C] mt-1">
              {project.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-sans text-[#8A8A8A] mt-3 uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#4A6FA5]" />
                {project.location}
              </span>
              <span>·</span>
              <span>{project.area}</span>
              <span>·</span>
              <span className="text-[#F7F4EF]">{project.role}</span>
            </div>
          </div>

          {/* High-Res Gallery Viewer */}
          <div className="space-y-2.5">
            <div className="relative group overflow-hidden bg-[#0E0E0E] aspect-[16/10] rounded-sm border border-white/10">
              <img
                src={currentImage}
                alt={currentCaption || `${project.title} - View ${safeIndex + 1}`}
                className="w-full h-full object-contain bg-[#0E0E0E] transition-opacity duration-300"
              />

              {project.gallery.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? project.gallery.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#C9A84C] text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev + 1) % project.gallery.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#C9A84C] text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 right-3 px-3 py-1 bg-black/80 backdrop-blur-md text-[11px] font-sans tracking-widest text-[#F7F4EF]">
                {safeIndex + 1} / {project.gallery.length}
              </div>
            </div>

            {currentCaption && (
              <p className="text-xs font-sans text-[#C9A84C] tracking-wider uppercase">
                {currentCaption}
              </p>
            )}
          </div>

          {/* Thumbnail Strip */}
          {project.gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {project.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative flex-shrink-0 w-24 h-16 overflow-hidden rounded-sm border cursor-pointer transition-all ${
                    idx === safeIndex
                      ? 'border-[#C9A84C] opacity-100'
                      : 'border-white/10 opacity-55 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={project.galleryCaptions?.[idx] || `Plate ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Editorial Description & Architectural Philosophy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-white/10">
            <div>
              <h4 className="text-xs uppercase font-sans tracking-[0.2em] text-[#C9A84C] mb-2 font-semibold">
                Project Narrative
              </h4>
              <p className="text-sm font-sans text-[#F7F4EF]/85 leading-relaxed tracking-wide">
                {project.description}
              </p>
            </div>

            <div>
              <h4 className="text-xs uppercase font-sans tracking-[0.2em] text-[#4A6FA5] mb-2 font-semibold">
                Design Intent
              </h4>
              <p className="text-sm font-serif italic text-[#F7F4EF]/85 leading-relaxed">
                “{project.philosophy}”
              </p>
              {project.software && (
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-sans text-[#8A8A8A]">
                  <Layers className="w-3.5 h-3.5 text-[#4A6FA5]" />
                  <span>Workflow: <strong className="text-[#F7F4EF] font-normal">{project.software}</strong></span>
                </div>
              )}
            </div>
          </div>

          {/* Detailed Spec Sheet & Material Palette */}
          <div className="p-6 bg-[#1A1A1A] border border-white/10 space-y-4 rounded-sm">
            <h4 className="text-xs uppercase font-sans tracking-[0.22em] text-[#C9A84C] font-semibold">
              Architectural Specifications & Material Palette
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-sans">
              <div>
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Structural System
                </span>
                <span className="text-[#F7F4EF] font-medium">
                  {project.specs.structuralSystem}
                </span>
              </div>

              <div>
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Climate & Passive Strategy
                </span>
                <span className="text-[#F7F4EF] font-medium">
                  {project.specs.climateStrategy}
                </span>
              </div>

              <div>
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Light & Orientation
                </span>
                <span className="text-[#F7F4EF] font-medium">
                  {project.specs.lightOrientation}
                </span>
              </div>

              <div>
                <span className="text-[#8A8A8A] block uppercase tracking-wider mb-1">
                  Primary Material Palette
                </span>
                <p className="text-[#C9A84C] font-medium">
                  {project.specs.primaryMaterials.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Distinctive Features */}
          <div>
            <h4 className="text-xs uppercase font-sans tracking-[0.2em] text-[#8A8A8A] mb-3">
              Key Architectural Highlights
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-[#171717] border-l-2 border-[#4A6FA5] text-xs font-sans text-[#F7F4EF]"
                >
                  {feat}
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs font-sans text-[#8A8A8A]">
              Commission a project with similar architectural language and technical rigor.
            </p>

            <button
              onClick={() => {
                onClose();
                onBookForProject(project.title);
              }}
              className="btn-gold-shimmer px-6 py-3 rounded-full bg-gradient-to-r from-[#C9A84C] to-[#DFBF68] text-[#111111] font-sans font-semibold text-xs uppercase tracking-[0.18em] cursor-pointer text-center"
            >
              Book Consultation for This Typology →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
