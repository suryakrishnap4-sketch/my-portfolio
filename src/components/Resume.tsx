import React from 'react';
import { Download } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolio';
import { RevealSection } from './RevealSection';

export const Resume: React.FC = () => {
  return (
    <section
      id="resume"
      className="mx-auto w-full max-w-[1100px] scroll-mt-[120px] border-t border-neutral-100 px-5 py-20 sm:px-8 sm:py-24"
    >
      <RevealSection>
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Resume
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-neutral-950 sm:text-3xl">
              Education &amp; Experience
            </h2>
          </div>

          {/* Place your PDF at public/resume.pdf so this link downloads it */}
          <a
            href="/resume.pdf"
            download="Surya_Krishna_P_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="no-print inline-flex w-fit items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-900 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-4 md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
              Education
            </p>
            {EDUCATION.map((edu) => (
              <div
                key={edu.title}
                className="rounded-3xl border border-neutral-200/80 bg-neutral-50/50 p-6"
              >
                <p className="text-xs font-semibold text-neutral-400">{edu.period}</p>
                <h3 className="mt-1.5 text-base font-bold text-neutral-950">{edu.title}</h3>
                <p className="mt-0.5 text-sm font-medium text-neutral-600">
                  {edu.organization}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-neutral-500">{edu.details}</p>
              </div>
            ))}
          </div>

          {/* Experience Column */}
          <div className="space-y-4 md:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
              Experience
            </p>
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.title}
                className="rounded-3xl border border-neutral-200/80 bg-white p-6 transition-colors hover:border-neutral-300"
              >
                <p className="text-xs font-semibold text-neutral-400">{exp.period}</p>
                <h3 className="mt-1 text-base font-bold text-neutral-950">{exp.title}</h3>
                <p className="mt-0.5 text-sm text-neutral-500">{exp.organization}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                  {exp.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </section>
  );
};
