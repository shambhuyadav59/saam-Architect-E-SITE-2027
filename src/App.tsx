import React, { useState, useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { BookingSystem } from './components/BookingSystem';
import { ContactSection, StudioLang } from './components/ContactSection';
import { StudioScheduleModal } from './components/StudioScheduleModal';
import { Footer } from './components/Footer';
import { FloatingElements } from './components/FloatingElements';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [preselectedEngagement, setPreselectedEngagement] = useState<string | undefined>();
  const [preselectedProject, setPreselectedProject] = useState<string | undefined>();
  const [currentLang, setCurrentLang] = useState<StudioLang>('en');

  // Sync scroll position with activeSection
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'services', 'process', 'book', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth navigation to a specific section
  const navigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectEngagementFromService = (engagementTitle: string) => {
    setPreselectedEngagement(engagementTitle);
    navigateToSection('book');
  };

  const handleBookForProject = (projectName: string) => {
    setPreselectedProject(projectName);
    navigateToSection('book');
  };

  return (
    <div className="relative min-h-screen bg-[#111111] text-[#F7F4EF] selection:bg-[#C9A84C]/30 selection:text-[#F7F4EF]">
      {/* Custom Luxury Cursor */}
      <CustomCursor />

      {/* Animated Brand Reveal Preloader (<= 2s) */}
      <Preloader />

      {/* Fixed Luxury Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenScheduleModal={() => setScheduleModalOpen(true)}
      />

      {/* Hero Section */}
      <div id="hero">
        <Hero
          onBookClick={() => navigateToSection('book')}
          onExploreClick={() => navigateToSection('projects')}
        />
      </div>

      {/* Studio Story / About */}
      <div id="about">
        <AboutSection />
      </div>

      {/* Portfolio Grid & Modal */}
      <div id="projects">
        <ProjectsSection onBookForProject={handleBookForProject} />
      </div>

      {/* Engagements / Services */}
      <div id="services">
        <ServicesSection onSelectEngagement={handleSelectEngagementFromService} />
      </div>

      {/* Process / Client Journey */}
      <div id="process">
        <ProcessSection />
      </div>

      {/* Google Calendar Appointment Booking Section (Primary Conversion) */}
      <section
        id="book"
        className="py-28 md:py-36 bg-[#111110] text-[#F7F4EF] relative border-t border-white/10"
      >
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#C9A84C]/70" />
              <span className="text-[11px] uppercase font-sans tracking-[0.26em] text-[#C9A84C] font-medium">
                05 · Official Studio Calendar
              </span>
              <span className="w-8 h-[1px] bg-[#C9A84C]/70" />
            </div>

            <h2
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.015em] text-[#F7F4EF]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Reserve a Consultation
            </h2>

            <p className="text-sm font-sans font-light text-[#9A948A] mt-4 leading-relaxed">
              Synchronized directly with Principal Architect Shambhu Yadav’s schedule. Choose your engagement format, select an available time in Nepal Standard Time (UTC +5:45), and receive immediate calendar confirmation.
            </p>
          </div>

          {/* Interactive 4-Step Booking Engine */}
          <BookingSystem
            preselectedEngagement={preselectedEngagement}
            preselectedProject={preselectedProject}
            onBookingSuccess={(refId) => {
              console.log('Consultation confirmed with reference:', refId);
            }}
          />
        </div>
      </section>

      {/* Studio Location & Direct Contact */}
      <div id="contact">
        <ContactSection
          currentLang={currentLang}
          onLanguageChange={(l) => setCurrentLang(l)}
        />
      </div>

      {/* Footer */}
      <Footer
        onNavigate={navigateToSection}
        onOpenScheduleModal={() => setScheduleModalOpen(true)}
      />

      {/* Floating Elements: WhatsApp FAB + Scroll-to-Book Pill */}
      <FloatingElements onBookClick={() => navigateToSection('book')} />

      {/* Studio Admin Schedule Modal */}
      <StudioScheduleModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
      />
    </div>
  );
}
