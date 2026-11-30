import React, { useEffect, useState } from 'react';
import { ArrowUp, FileText, Home, Sparkles, User } from 'lucide-react';

type SectionId = 'top' | 'projects' | 'about' | 'resume';

interface DockItem {
  id: SectionId;
  label: string;
  icon: React.ReactNode;
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'top', label: 'Home', icon: <Home className="h-4 w-4 sm:h-[18px] sm:w-[18px]" /> },
  {
    id: 'projects',
    label: 'Projects',
    icon: <Sparkles className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />,
  },
  { id: 'about', label: 'About', icon: <User className="h-4 w-4 sm:h-[18px] sm:w-[18px]" /> },
  {
    id: 'resume',
    label: 'Resume',
    icon: <FileText className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />,
  },
];

export const BottomDock: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Detect which section is currently in view using IntersectionObserver
  useEffect(() => {
    const sectionIds: SectionId[] = ['top', 'projects', 'about', 'resume'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        });
      },
      {
        // Trigger when a section enters the middle reading band of the viewport
        rootMargin: '-32% 0px -48% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 320);
      if (window.scrollY < 140) {
        setActiveSection('top');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: SectionId) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Floating Bottom Center Dock */}
      <nav
        aria-label="Quick section dock"
        className="no-print fixed bottom-4 left-1/2 z-50 -translate-x-1/2 sm:bottom-6"
      >
        <div className="flex items-center gap-1.5 rounded-full border border-neutral-200/90 bg-white/95 px-2 py-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.1)] backdrop-blur-md sm:gap-2 sm:px-2.5 sm:py-2">
          {DOCK_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <div key={item.id} className="group relative flex flex-col items-center">
                {/* Tooltip above icon */}
                <span
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 rounded-full bg-neutral-900 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white opacity-0 shadow-sm transition-all duration-200 group-hover:-top-10 group-hover:opacity-100"
                >
                  {item.label}
                </span>

                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-label={item.label}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-200 sm:h-10 sm:w-10 ${
                    isActive
                      ? 'bg-neutral-950 text-white shadow-sm'
                      : 'text-neutral-600 hover:scale-110 hover:bg-neutral-100 hover:text-neutral-950'
                  }`}
                >
                  {item.icon}
                </button>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Small Round Back-to-Top Arrow Button (Bottom Right) */}
      <button
        type="button"
        onClick={() => scrollToSection('top')}
        aria-label="Back to top"
        className={`no-print fixed right-4 bottom-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200/90 bg-white/95 text-neutral-700 shadow-[0_6px_24px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-300 hover:bg-neutral-950 hover:text-white sm:right-7 sm:bottom-6 sm:h-11 sm:w-11 ${
          showBackToTop
            ? 'pointer-events-auto scale-100 opacity-100'
            : 'pointer-events-none scale-75 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
};
