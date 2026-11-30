import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mx-auto w-full max-w-[1100px] border-t border-neutral-100 px-5 pt-10 pb-28 sm:px-8 sm:pb-32">
      <div className="flex flex-col items-center justify-between gap-3 text-xs text-neutral-400 sm:flex-row">
        <p>© 2026 Surya Krishna P. Built with code and curiosity.</p>

        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-medium text-neutral-400 transition-colors hover:text-neutral-950"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
};
