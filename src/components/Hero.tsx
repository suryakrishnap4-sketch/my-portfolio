import React, { useEffect, useState } from 'react';
import portraitImg from '../assets/portrait.jpeg';
import { PROFILE } from '../data/portfolio';

const HERO_WORDS = [
  { text: 'Code', color: '#22e55c', tilt: -5 },
  { text: 'Build', color: '#3b82f6', tilt: -2 },
  { text: 'Debug', color: '#ff3d81', tilt: -6 },
  { text: 'Deploy', color: '#ff8a00', tilt: -3 },
  { text: 'Train', color: '#a855f7', tilt: -5 },
  { text: 'Ship', color: '#06b6d4', tilt: -2 },
];
const DRAW_MS = 200;
const HOLD_MS = 300;
const EXIT_MS = 100;

export const Hero: React.FC = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let exitTimer: number | undefined;
    let nextTimer: number | undefined;
    let active = true;

    const cycle = () => {
      setIsExiting(false);
      exitTimer = window.setTimeout(() => {
        if (!active) return;
        setIsExiting(true);
        nextTimer = window.setTimeout(() => {
          if (!active) return;
          setWordIndex((current) => (current + 1) % HERO_WORDS.length);
          cycle();
        }, EXIT_MS);
      }, DRAW_MS + HOLD_MS);
    };

    cycle();
    return () => {
      active = false;
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (nextTimer !== undefined) window.clearTimeout(nextTimer);
    };
  }, []);

  const activeEntry = HERO_WORDS[wordIndex];

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="hero-section relative mx-auto flex w-full max-w-[1100px] scroll-mt-[120px] flex-col items-center bg-white px-4 pt-14 pb-6 text-center sm:pt-18 sm:pb-10"
    >
      <h1 className="max-w-3xl text-[34px] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#111111] sm:text-[42px] md:text-[48px]">
        {PROFILE.headlineLine1}
        <br />
        {PROFILE.headlineLine2Prefix}
        <span className="text-[#9CA3AF]">{PROFILE.headlineLine2Highlight}</span>
        {PROFILE.headlineLine2Suffix}
      </h1>

      <div className="mt-7 sm:mt-8">
        <button
          type="button"
          onClick={scrollToProjects}
          className="cursor-pointer rounded-full border border-neutral-200/90 bg-white px-6 py-2.5 text-[12.5px] font-semibold text-neutral-900 shadow-[0_2px_14px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.07)] active:translate-y-0 sm:px-7 sm:py-3 sm:text-[13px]"
        >
          {PROFILE.ctaLabel}
        </button>
      </div>

      <div className="photo-wrap hero-photo-wrapper mt-[136px] flex w-full max-w-[310px] flex-col items-center sm:mt-[144px] sm:max-w-[340px]"
        style={{
          '--c': activeEntry.color,
          '--tilt': `${activeEntry.tilt}deg`,
          '--word-offset-x': '0px',
          '--word-overlap': '4px',
        } as React.CSSProperties}
      >
        <div className="hero-word" aria-hidden="true">
          <span className="sparks"><i></i><i></i><i></i></span>
          <span className={`word ${isExiting ? 'exit' : 'enter'}`} id="heroWord">
            {activeEntry.text}
          </span>
        </div>

        <div className="hero-photo relative w-full overflow-hidden">
          <img
            src={portraitImg}
            alt={`${PROFILE.fullName} portrait`}
            width={2596}
            height={2339}
            className="portrait-fade mx-auto block h-auto w-full select-none object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/80 to-transparent"
          />
        </div>
      </div>
    </section>
  );
};
