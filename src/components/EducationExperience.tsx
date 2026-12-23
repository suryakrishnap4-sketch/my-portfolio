import React, { useEffect, useRef, useState } from 'react';
import { BriefcaseBusiness, CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { RevealSection } from './RevealSection';

interface EducationEntry {
  label: string;
  pill: string | null;
  logo: string;
  tileBg: string;
  name: string;
  subtitle: string | null;
  location: string | null;
  highlight: {
    label: string;
    value: string;
    numericValue?: number;
  } | null;
  bullets: string[];
  tag: string | null;
  logoFit?: 'contain' | 'cover';
  logoScale?: number;
  logoOffsetX?: number;
}

interface ExperienceEntry {
  startDate: string;
  endDate: string;
  logo: string;
  tileBg: string;
  label: string;
  org: string;
  role: string;
  bullets: string[];
  logoScale?: number;
  logoCentered?: boolean;
  logoOffsetX?: number;
}

const EDUCATION: EducationEntry[] = [
  {
    label: 'UNDERGRADUATE DEGREE',
    pill: '2nd Year · Present', // TODO: replace with start-end years when provided.
    logo: `${import.meta.env.BASE_URL}assets/logos/vit-ap.png`,
    tileBg: '#ffffff',
    name: 'Vellore Institute of Technology, Andhra Pradesh (VIT-AP)',
    subtitle: 'Computer Science (AI & ML)',
    location: 'Amaravati, Andhra Pradesh, India',
    highlight: { label: 'CGPA', value: '8.95', numericValue: 8.95 },
    bullets: [
      'Specializing in Artificial Intelligence and Machine Learning.',
      'Member of the Data Science Club research team and the Microsoft Club hi-tech team.',
    ],
    tag: 'COMPUTER SCIENCE · AI & ML',
  },
  {
    label: 'SCHOOLING',
    pill: null, // TODO: add school years when provided.
    logo: `${import.meta.env.BASE_URL}assets/logos/amrita-vidyalayam.png`,
    tileBg: '#10213b',
    name: 'Amrita Vidyalayam',
    subtitle: 'School education',
    location: 'Thrissur, Kerala, India',
    highlight: null,
    bullets: [
      'Built my academic foundation and my early interest in technology and problem solving.',
      'Strengthened my foundation in core subjects and developed logical reasoning.',
      'Learned to approach challenges with curiosity, patience, and clear thinking.',
    ],
    tag: 'SCHOOLING',
    logoFit: 'cover',
  },
];

const EXPERIENCE: ExperienceEntry[] = [
  {
    startDate: '2026-07-15',
    endDate: 'Present',
    logo: `${import.meta.env.BASE_URL}assets/logos/microsoft-club.png`,
    tileBg: '#ffffff',
    label: '2ND YEAR',
    org: 'Microsoft Club, VIT-AP',
    role: 'Member, Hi-Tech Team',
    logoScale: 1.7,
    logoOffsetX: 10,
    bullets: [
      'Working with the Hi-Tech team on technical projects and events.',
    ],
  },
  {
    startDate: '2025-11-12',
    endDate: 'Present',
    logo: `${import.meta.env.BASE_URL}assets/logos/data-science-club.png`,
    tileBg: '#ffffff',
    label: '1ST YEAR',
    org: 'Data Science Club, VIT-AP',
    role: 'Member, Research Team',
    bullets: [
      'Part of the research team, working on data science and machine learning topics.',
    ],
  },
];

const formatMonthYear = (date: string) =>
  new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`));

const getDuration = (startDate: string) => {
  const start = new Date(`${startDate}T00:00:00`);
  const now = new Date();
  let months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
  if (now.getDate() < start.getDate()) months -= 1;
  months = Math.max(0, months);

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const yearLabel = `${years} yr${years === 1 ? '' : 's'}`;
  const monthLabel = `${remainingMonths} mo${remainingMonths === 1 ? '' : 's'}`;

  if (years > 0) return remainingMonths > 0 ? `${yearLabel} ${monthLabel}` : yearLabel;
  return monthLabel;
};

const LogoTile: React.FC<{
  src: string;
  name: string;
  tileBg: string;
  fit?: 'contain' | 'cover';
  scale?: number;
  offsetX?: number;
}> = ({ src, name, tileBg, fit = 'contain', scale = 1, offsetX = 0 }) => {
  const [logoFailed, setLogoFailed] = useState(false);
  const initials = name.includes('VIT-AP')
    ? 'VIT-AP'
    : name
        .split(/[\s,-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase();

  return (
    <div
      className="flex h-[80px] w-[80px] shrink-0 items-center justify-center overflow-hidden rounded-[20px] border border-white/10"
      style={{ backgroundColor: tileBg }}
    >
      {!logoFailed ? (
        <img
          src={src}
          alt={`${name} logo`}
          className={`block h-full w-full ${fit === 'contain' ? 'object-contain p-[6px]' : 'object-cover'}`}
          style={{
            objectPosition: 'center',
            transform: `translateX(${offsetX}px) scale(${scale})`,
            transformOrigin: 'center',
          }}
          onError={() => setLogoFailed(true)}
        />
      ) : (
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300/30 bg-white text-xs font-bold tracking-wide text-neutral-800">
          {initials}
        </span>
      )}
    </div>
  );
};

const CountUp: React.FC<{ value: number }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setCount(value);
      return;
    }

    let frameId = 0;
    let observer: IntersectionObserver | undefined;
    const animateCount = () => {
      const start = performance.now();
      const duration = 1300;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCount(value * eased);
        if (progress < 1) frameId = window.requestAnimationFrame(tick);
      };
      frameId = window.requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      animateCount();
      return () => window.cancelAnimationFrame(frameId);
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCount();
          observer?.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(node);

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [value]);

  return <span ref={ref}>{count.toFixed(2)}</span>;
};

const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}> = ({ children, className = '', style }) => {
  const ref = useRef<HTMLElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    ref.current?.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
    ref.current?.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
  };

  return (
    <article
      ref={ref}
      style={style}
      onPointerMove={handlePointerMove}
      className={`portfolio-dark-card relative isolate overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#111113] p-6 sm:p-8 ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </article>
  );
};

const BulletList: React.FC<{ bullets: string[] }> = ({ bullets }) => (
  <ul className="space-y-3">
    {bullets.filter(Boolean).map((bullet) => (
      <li key={bullet} className="flex gap-3 text-[15px] leading-relaxed text-[#a1a1aa] sm:text-base">
        <span className="mt-0.5 shrink-0 text-base font-mono text-[#39ff6a]" aria-hidden="true">
          ✦
        </span>
        <span>{bullet}</span>
      </li>
    ))}
  </ul>
);

const EducationCard: React.FC<{ entry: EducationEntry; index: number }> = ({
  entry,
  index,
}) => (
  <SpotlightCard
    style={{ transitionDelay: `${index * 140}ms` }}
    className="education-card h-full"
  >
    <div className="education-row education-card-header flex min-h-7 flex-wrap items-center justify-between gap-3">
      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#39ff6a] sm:text-xs">
        <GraduationCap className="h-[18px] w-[18px]" aria-hidden="true" />
        {entry.label}
      </span>
      {entry.pill && (
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#d4d4d8] sm:text-xs">
          <CalendarDays className="h-4 w-4 text-[#39ff6a]" aria-hidden="true" />
          {entry.pill}
        </span>
      )}
    </div>

    <div className="education-row education-card-logo">
      <LogoTile
        src={entry.logo}
        name={entry.name}
        tileBg={entry.tileBg}
        fit={entry.logoFit}
        scale={entry.logoScale}
        offsetX={entry.logoOffsetX}
      />
    </div>

    <h3 className="education-row education-card-title text-[18px] font-bold leading-[1.35] tracking-[-0.035em] text-white lg:text-[20px] lg:leading-[1.3]">
      {entry.name}
    </h3>
    <div className="education-row education-card-subtitle">
      {entry.subtitle && <p className="text-base font-medium text-[#d4d4d8]">{entry.subtitle}</p>}
    </div>
    <div className="education-row education-card-location">
      {entry.location && (
        <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wide text-[#a1a1aa] sm:text-xs">
          <MapPin className="h-4 w-4 text-[#39ff6a]" aria-hidden="true" />
          {entry.location}
        </p>
      )}
    </div>
    <div className="education-row education-card-divider">
      <div className="h-px w-full bg-white/[0.08]" />
    </div>
    <div className="education-row education-card-bullets">
      {entry.bullets.length > 0 && <BulletList bullets={entry.bullets} />}
    </div>
    <div className="education-row education-card-highlight">
      {entry.highlight && (
        <div className="w-fit rounded-2xl border border-[#39ff6a]/35 bg-[#39ff6a]/[0.07] px-5 py-3 shadow-[0_0_30px_rgba(57,255,106,0.12)]">
          <p className="font-mono text-[9px] font-semibold tracking-[0.16em] text-[#39ff6a]">
            {entry.highlight.label}
          </p>
          <p className="mt-0.5 text-4xl font-bold tracking-tight text-white">
            {entry.highlight.numericValue !== undefined ? (
              <CountUp value={entry.highlight.numericValue} />
            ) : (
              entry.highlight.value
            )}
          </p>
        </div>
      )}
    </div>
    <div className="education-row education-card-tag flex items-end pt-6">
      {entry.tag && (
        <span className="mt-auto inline-flex w-fit rounded-full border border-white/[0.12] px-3.5 py-2 font-mono text-[10px] tracking-[0.1em] text-[#d4d4d8]">
          {entry.tag}
        </span>
      )}
    </div>
  </SpotlightCard>
);

export const EducationExperience: React.FC = () => (
  <div className="education-experience-panel relative overflow-hidden rounded-t-[40px] bg-[#0a0a0b]">
    <div className="relative z-10 mx-auto w-full max-w-[1100px] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20">
      <section id="education" className="scroll-mt-[120px]">
        <RevealSection>
          <div className="mb-8 sm:mb-10">
            <h2 className="text-4xl font-bold tracking-[-0.035em] text-white sm:text-5xl">
              Education
            </h2>
          </div>

          <div className="education-cards-grid grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-x-6 md:gap-y-0">
            {EDUCATION.map((entry, index) => (
              <EducationCard key={entry.name} entry={entry} index={index} />
            ))}
          </div>
        </RevealSection>
      </section>

      <section id="experience" className="mt-20 scroll-mt-[120px] sm:mt-24">
        <RevealSection>
          <div className="mb-8 sm:mb-10">
            <h2 className="text-4xl font-bold tracking-[-0.035em] text-white sm:text-5xl">
              Experience
            </h2>
          </div>

          <div className="experience-timeline relative">
            <div className="experience-timeline-line" aria-hidden="true" />
            <div className="space-y-6 md:space-y-8">
              {EXPERIENCE.map((entry, index) => (
                <article
                  key={`${entry.org}-${entry.startDate}`}
                  style={{ transitionDelay: `${index * 140}ms` }}
                  className="experience-entry relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-3 gap-y-3 md:grid-cols-[200px_24px_minmax(0,1fr)] md:gap-x-4 md:gap-y-0"
                >
                  <div className="col-start-2 row-start-1 md:col-start-1 md:row-span-2 md:pt-1">
                    <div className="experience-date-desktop hidden text-right tabular-nums md:block">
                      <p className="text-[22px] font-semibold leading-tight text-white">
                        {formatMonthYear(entry.startDate)}
                      </p>
                      <p className="mt-1 inline-flex items-center justify-end gap-2 text-sm font-semibold text-[#39ff6a]">
                        <span aria-hidden="true">→</span>
                        {entry.endDate}
                        {entry.endDate === 'Present' && (
                          <span className="experience-present-dot h-2 w-2 rounded-full bg-[#39ff6a]" />
                        )}
                      </p>
                      <p className="mt-1 text-xs text-[#a1a1aa]">{getDuration(entry.startDate)}</p>
                    </div>
                    <p className="whitespace-nowrap text-xs font-medium tabular-nums text-[#d4d4d8] md:hidden">
                      {formatMonthYear(entry.startDate)}{' '}
                      <span className="text-[#39ff6a]">→</span> {entry.endDate}
                      {entry.endDate === 'Present' && (
                        <span className="experience-present-dot ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#39ff6a] align-middle" />
                      )}
                      <span className="text-[#a1a1aa]"> · {getDuration(entry.startDate)}</span>
                    </p>
                  </div>

                  <div className="col-start-1 row-start-2 flex justify-center md:col-start-2 md:row-start-1 md:row-span-2 md:pt-2">
                    <span className="experience-timeline-node h-3 w-3 rounded-full border-[3px] border-[#0a0a0b] bg-[#39ff6a]" />
                  </div>

                  <SpotlightCard
                    style={{ transitionDelay: `${index * 140}ms` }}
                    className="experience-entry-card col-start-2 row-start-2 md:col-start-3 md:row-start-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#39ff6a] sm:text-xs">
                        <BriefcaseBusiness className="h-[18px] w-[18px]" aria-hidden="true" />
                        {entry.label}
                      </span>
                      {entry.endDate === 'Present' && (
                        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[#39ff6a]">
                          <span className="experience-present-dot h-1.5 w-1.5 rounded-full bg-[#39ff6a]" />
                          Active
                        </span>
                      )}
                    </div>

                    <div className="mt-6">
                      <LogoTile
                        src={entry.logo}
                        name={entry.org}
                        tileBg={entry.tileBg}
                        scale={entry.logoScale}
                        offsetX={entry.logoOffsetX}
                      />
                    </div>
                    <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-white">
                      {entry.org}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[#d4d4d8]">
                      {entry.role}
                    </p>
                    <div className="my-6 h-px w-full bg-white/[0.08]" />
                    <BulletList bullets={entry.bullets} />
                  </SpotlightCard>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  </div>
);
