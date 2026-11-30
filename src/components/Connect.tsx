import React, { useEffect, useRef, useState } from 'react';

// ============================================================================
// SOCIAL LINKS CONFIG
// Replace these placeholder URLs with your real profile links.
// ============================================================================
const SOCIAL_LINKS = {
  github: 'https://github.com/suryakrishnap4-sketch',
  email: 'mailto:suryakrishnap4@gmail.com',
  instagram: 'https://www.instagram.com/_.sur_y_a._?avpt=OWhiMzR2b3piM29j',
  linkedin:
    'https://www.linkedin.com/in/surya-krishna-p-47230b381?utm_source=share_via&utm_content=profile&utm_medium=member_android',
};

interface SocialButton {
  id: string;
  tooltip: string;
  href: string;
  icon: React.ReactNode;
}

const SOCIAL_ITEMS: SocialButton[] = [
  {
    id: 'github',
    tooltip: 'GitHub',
    href: SOCIAL_LINKS.github,
    icon: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current" aria-hidden="true">
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.71-.23.71-.5 0-.25-.01-1.08-.01-1.96-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.06.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.27-4.78-1.16-4.78-5.18 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.34.1-2.78 0 0 .88-.28 2.89 1.08a10.05 10.05 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.44.21 2.51.1 2.78.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.91-4.8 5.17.38.33.72.97.72 1.96 0 1.42-.01 2.56-.01 2.91 0 .28.19.61.72.5A10.51 10.51 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z" />
      </svg>
    ),
  },
  {
    id: 'email',
    tooltip: 'Gmail',
    href: SOCIAL_LINKS.email,
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M2.25 6.75v10.5c0 .83.67 1.5 1.5 1.5h2.5v-7.44L2.25 8.2V6.75Z"
        />
        <path
          fill="#34A853"
          d="M17.75 18.75h2.5c.83 0 1.5-.67 1.5-1.5V6.75V8.2l-4 3.11v7.44Z"
        />
        <path
          fill="#FBBC04"
          d="M17.75 5.25v6.06l4-3.11V6.75c0-1.34-1.53-2.1-2.59-1.29l-1.41 1.09Z"
        />
        <path
          fill="#EA4335"
          d="M6.25 11.31V5.25L12 9.72l5.75-4.47v6.06L12 15.78 6.25 11.31Z"
        />
        <path
          fill="#EA4335"
          d="M2.25 6.75V8.2l4 3.11V5.25L4.84 4.16C3.78 3.35 2.25 4.11 2.25 6.75Z"
        />
      </svg>
    ),
  },
  {
    id: 'instagram',
    tooltip: 'Instagram',
    href: SOCIAL_LINKS.instagram,
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
        <path fill="url(#ig-gradient)" d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.15 2.3a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    tooltip: 'LinkedIn',
    href: SOCIAL_LINKS.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#0A66C2" />
        <text x="12" y="17" textAnchor="middle" fill="white" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700">in</text>
      </svg>
    ),
  },
];

export const Connect: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="connect"
      className="mx-auto flex w-full max-w-[900px] flex-col items-center scroll-mt-[120px] border-t border-neutral-100 px-5 py-24 text-center sm:py-28"
    >
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FEDA75" />
            <stop offset="25%" stopColor="#FA7E1E" />
            <stop offset="50%" stopColor="#D62976" />
            <stop offset="75%" stopColor="#962FBF" />
            <stop offset="100%" stopColor="#4F5BD5" />
          </linearGradient>
        </defs>
      </svg>
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
        Connect
      </p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-neutral-950 sm:text-4xl">
        Let&apos;s Connect
      </h2>
      <p className="connect-subtitle mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-neutral-500">
        Have an idea, project or opportunity? Let&apos;s build something together.
      </p>

      {/* 4 Circular Icon Buttons with Staggered Pop-In & Hover Tooltip */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
        {SOCIAL_ITEMS.filter((item) => Boolean(item.href)).map((item, index) => (
          <div
            key={item.id}
            style={{
              animationDelay: hasEntered ? `${index * 100}ms` : '0ms',
            }}
            className={hasEntered ? 'animate-icon-pop opacity-0' : 'scale-0 opacity-0'}
          >
            <div className="group relative flex flex-col items-center">
              {/* Hover Tooltip */}
              <span
                role="tooltip"
                className="pointer-events-none invisible absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-full bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
              >
                {item.tooltip}
              </span>

              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.tooltip}
                className={`flex h-14 w-14 items-center justify-center rounded-full border border-neutral-200/90 bg-white shadow-[0_3px_14px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-[6px] hover:scale-110 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 ${
                  item.id === 'github'
                    ? 'text-[#181717] hover:border-[#181717]/35 hover:shadow-[0_12px_28px_rgba(24,23,23,0.18)]'
                    : item.id === 'email'
                      ? 'hover:border-[#EA4335]/35 hover:shadow-[0_12px_28px_rgba(234,67,53,0.18)]'
                      : item.id === 'instagram'
                        ? 'hover:border-[#D62976]/35 hover:shadow-[0_12px_28px_rgba(214,41,118,0.18)]'
                        : 'hover:border-[#0A66C2]/35 hover:shadow-[0_12px_28px_rgba(10,102,194,0.18)]'
                }`}
              >
                {item.icon}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
