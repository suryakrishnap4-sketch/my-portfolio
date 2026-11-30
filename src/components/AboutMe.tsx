import React from 'react';
import { ABOUT_ME } from '../data/portfolio';
import { RevealSection } from './RevealSection';

export const AboutMe: React.FC = () => {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1100px] scroll-mt-[120px] border-t border-neutral-100 px-5 py-20 sm:px-8 sm:py-24"
    >
      <RevealSection>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
              About Me
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-neutral-950 sm:text-3xl">
              Curious coder, AI &amp; ML builder.
            </h2>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
              <span className="h-2 w-2 rounded-full bg-[#22FF55]" />
              Open to internships &amp; collaborations
            </div>
          </div>

          <div className="space-y-5 text-[15px] leading-relaxed text-neutral-600 md:col-span-7">
            <p>{ABOUT_ME.intro}</p>
            <p>{ABOUT_ME.lookingFor}</p>

            <div className="pt-2">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                Skills &amp; Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {ABOUT_ME.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-800 shadow-[0_1px_6px_rgba(0,0,0,0.02)] transition-colors hover:border-neutral-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
};
