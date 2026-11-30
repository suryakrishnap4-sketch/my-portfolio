import React from 'react';
import { PROFILE } from '../data/portfolio';

// Navigation links shown on the right side of the floating pill navbar
const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About Me', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Connect', href: '#connect' },
];

export const Navbar: React.FC = () => {
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-5 z-40 mx-auto w-full max-w-[1100px] px-4 sm:px-8">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between gap-4 rounded-full border border-neutral-200/80 bg-white/95 px-7 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)] backdrop-blur-md sm:px-9 sm:py-3.5"
      >
        {/* Left side: Name | Location (Location hidden on mobile for clean spacing) */}
        <a
          href="#top"
          onClick={(e) => handleSmoothScroll(e, '#top')}
          className="flex shrink-0 items-center gap-3.5 text-[12.5px] whitespace-nowrap tracking-[0.01em] transition-opacity hover:opacity-80 sm:gap-4 sm:text-[13.5px]"
        >
          <span className="font-semibold whitespace-nowrap text-neutral-900">
            {PROFILE.fullName}
          </span>
          <span className="hidden font-light text-neutral-300 sm:inline">|</span>
          <span className="hidden font-normal text-neutral-400 sm:inline">
            {PROFILE.location}
          </span>
        </a>

        {/* Right side: Smooth-scroll section links */}
        <ul className="flex items-center gap-3.5 sm:gap-7 md:gap-8">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="text-[11.5px] font-medium whitespace-nowrap text-neutral-700 transition-colors hover:text-neutral-950 sm:text-[13px]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
