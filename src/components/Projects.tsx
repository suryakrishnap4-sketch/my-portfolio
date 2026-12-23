import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { RevealSection } from './RevealSection';

export interface ProjectStat {
  label: string;
  value: string;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  stats: ProjectStat[];
  githubLink: string;
  demoLink: string;
  /**
   * Optional path or URL to your own screenshot (e.g. "/images/chatbot.png").
   * Leave as "" to show the built-in interactive floating mockup.
   */
  imageSrc: string;
  theme: 'navy' | 'lavender' | 'green';
}

// ============================================================================
// PROJECTS DATA ARRAY
// Edit, reorder, or add new projects here. To use your own screenshot,
// place an image in public/images/ and set imageSrc: "/images/your-image.png".
// ============================================================================
const PROJECTS: ShowcaseProject[] = [
  {
    id: 'forgeshield',
    title: 'ForgeShield',
    description:
      'Manual receipt verification is slow and misses subtle digital edits. I built a zero-backend forensic web app that detects tampering in real time using browser-native ELA heatmaps, SHA-256 fingerprinting, pHash duplicate detection, and OCR math checks.',
    tags: ['React', 'Canvas ELA', 'Tesseract.js', 'SHA-256', 'pHash'],
    stats: [
      { label: 'Privacy model', value: '100% Client-Side' },
      { label: 'Tamper detection', value: 'ELA + OCR Math' },
      { label: 'Duplicate guard', value: '64-bit pHash Vault' },
    ],
    githubLink: 'https://github.com/suryakrishnap4-sketch/forgeshield',
    demoLink: 'https://forgeshield-one.vercel.app',
    imageSrc: '',
    theme: 'navy',
  },
  {
    id: 'ml-prediction-model',
    title: 'ML Prediction Model',
    description:
      'Forecasting outcomes from noisy tabular datasets required hours of manual tuning. I engineered an end-to-end machine learning pipeline automating preprocessing, model training, and real-time inference via REST API.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'FastAPI'],
    stats: [
      { label: 'F1 Score', value: '0.94' },
      { label: 'Inference latency', value: '45 ms' },
      { label: 'Training samples', value: '50k+ rows' },
    ],
    githubLink: 'https://github.com/YOUR_USERNAME/ml-prediction-model',
    demoLink: 'https://your-demo-link.com/ml-prediction-model',
    imageSrc: '',
    theme: 'lavender',
  },
  {
    id: 'full-stack-web-app',
    title: 'Full-Stack Web App',
    description:
      'Coordinating tasks and team updates meant jumping between disconnected spreadsheets and tools. I built a responsive full-stack platform with role-based authentication, REST APIs, and instant database sync.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    stats: [
      { label: 'API uptime', value: '99.9%' },
      { label: 'Query latency', value: '< 80 ms' },
      { label: 'Lighthouse score', value: '98 / 100' },
    ],
    githubLink: 'https://github.com/YOUR_USERNAME/full-stack-web-app',
    demoLink: 'https://your-demo-link.com/full-stack-web-app',
    imageSrc: '',
    theme: 'green',
  },
];

const THEME_STYLES: Record<
  ShowcaseProject['theme'],
  {
    card: string;
    title: string;
    description: string;
    tag: string;
    statBorder: string;
    statLabel: string;
    statValue: string;
    primaryBtn: string;
    secondaryBtn: string;
  }
> = {
  navy: {
    card: 'bg-gradient-to-br from-[#17130A] via-[#241907] to-[#3B280C] text-white border border-amber-400/20',
    title: 'text-white',
    description: 'text-amber-100/85',
    tag: 'border border-amber-300/25 bg-amber-200/10 text-amber-50 backdrop-blur-sm',
    statBorder: 'border-amber-100/15',
    statLabel: 'text-amber-200/75',
    statValue: 'text-white',
    primaryBtn: 'bg-white text-neutral-950 hover:bg-amber-50',
    secondaryBtn:
      'border border-amber-200/25 bg-white/5 text-amber-50 hover:bg-amber-200/10',
  },
  lavender: {
    card: 'bg-gradient-to-br from-[#FFFFFF] via-[#F7F6FF] to-[#ECE9FE] text-neutral-950 border border-[#E4DFF9]',
    title: 'text-neutral-950',
    description: 'text-neutral-600',
    tag: 'bg-blue-600 text-white shadow-xs',
    statBorder: 'border-neutral-200/80',
    statLabel: 'text-neutral-500',
    statValue: 'text-neutral-950',
    primaryBtn: 'bg-neutral-950 text-white hover:bg-neutral-800',
    secondaryBtn:
      'border border-neutral-300 bg-white text-neutral-800 hover:border-neutral-400 hover:bg-neutral-50',
  },
  green: {
    card: 'bg-gradient-to-br from-[#06281E] via-[#0B3D2C] to-[#135A40] text-white border border-emerald-900/40',
    title: 'text-white',
    description: 'text-emerald-100/85',
    tag: 'border border-white/20 bg-white/10 text-white backdrop-blur-sm',
    statBorder: 'border-white/15',
    statLabel: 'text-emerald-200/75',
    statValue: 'text-white',
    primaryBtn: 'bg-white text-neutral-950 hover:bg-emerald-50',
    secondaryBtn: 'border border-white/25 bg-white/10 text-white hover:bg-white/20',
  },
};

const ProjectMockup: React.FC<{ project: ShowcaseProject }> = ({ project }) => {
  // If user added a real screenshot in imageSrc, display it inside the floating frame
  if (project.imageSrc) {
    return (
      <div className="relative flex h-full min-h-[270px] items-center justify-center transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1">
        <img
          src={project.imageSrc}
          alt={`${project.title} preview`}
          className="max-h-[320px] w-full rounded-2xl object-cover shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
        />
      </div>
    );
  }

  // Built-in placeholder visual mockups with floating chips per card theme
  if (project.theme === 'navy') {
    return (
      <div className="relative flex min-h-[290px] items-center justify-center py-4 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1">
        {/* Floating glass badges */}
        <div className="animate-float-slow absolute top-1 left-2 z-20 rounded-full border border-amber-200/25 bg-amber-300/10 px-3 py-1 text-[11px] font-medium text-amber-100 shadow-lg backdrop-blur-md sm:left-4">
          Forensic ELA Engine
        </div>
        <div className="animate-float-delayed absolute right-1 bottom-2 z-20 rounded-full border border-emerald-300/30 bg-emerald-400/20 px-3 py-1 text-[11px] font-semibold text-emerald-200 shadow-lg backdrop-blur-md sm:right-4">
          0.4s local scan
        </div>

        {/* Receipt verification mockup */}
        <div className="w-full max-w-[310px] rounded-[28px] border border-amber-200/20 bg-[#17130A]/85 p-4 shadow-[0_24px_50px_rgba(0,0,0,0.35)] backdrop-blur-md">
          <div className="mb-3.5 flex items-center justify-between border-b border-amber-100/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22FF55]" />
              <span className="text-xs font-semibold text-white">ForgeShield v2.0</span>
            </div>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-emerald-200">
              Zero-Upload
            </span>
          </div>

          <div className="rounded-2xl border border-amber-100/10 bg-white/[0.04] p-3.5">
            <p className="text-[10px] font-semibold tracking-wide text-white/75">
              METRO FRESH MARKET · INV-884920
            </p>
            <div className="mt-3">
              <span className="inline-flex rounded-full border border-emerald-300/25 bg-emerald-400/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-200">
                13% Low Risk — Authentic
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[9px] text-emerald-100">
                ELA Clean
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[9px] text-emerald-100">
                SHA-256 Match
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[9px] text-emerald-100">
                OCR Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.theme === 'lavender') {
    return (
      <div className="relative flex min-h-[290px] items-center justify-center py-4 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1">
        {/* Floating data chips */}
        <div className="animate-float-slow absolute top-1 right-2 z-20 rounded-full border border-indigo-200 bg-white px-3 py-1 text-[11px] font-semibold text-indigo-700 shadow-md sm:right-5">
          AUC-ROC: 0.96
        </div>
        <div className="animate-float-delayed absolute bottom-2 left-2 z-20 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-semibold text-white shadow-md sm:left-4">
          50k+ samples trained
        </div>

        {/* Analytics / Prediction Card Mockup */}
        <div className="w-full max-w-[330px] rounded-2xl border border-indigo-100 bg-white p-5 shadow-[0_20px_45px_rgba(79,70,229,0.12)]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                Model Evaluation
              </p>
              <p className="text-sm font-bold text-neutral-900">Gradient Boost + NN</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              +14.2% lift
            </span>
          </div>

          <div className="flex h-28 items-end gap-2.5 rounded-xl bg-[#F8F7FF] p-3">
            {[42, 58, 51, 72, 66, 86, 94].map((height, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                <div
                  style={{ height: `${height}%` }}
                  className={`w-full rounded-md ${
                    idx === 6
                      ? 'bg-blue-600'
                      : idx >= 4
                        ? 'bg-indigo-400'
                        : 'bg-indigo-200'
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-neutral-50 px-2 py-1.5">
              <p className="text-[10px] text-neutral-400">Precision</p>
              <p className="text-xs font-bold text-neutral-900">94.1%</p>
            </div>
            <div className="rounded-lg bg-neutral-50 px-2 py-1.5">
              <p className="text-[10px] text-neutral-400">Recall</p>
              <p className="text-xs font-bold text-neutral-900">93.6%</p>
            </div>
            <div className="rounded-lg bg-neutral-50 px-2 py-1.5">
              <p className="text-[10px] text-neutral-400">Latency</p>
              <p className="text-xs font-bold text-neutral-900">45 ms</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Card 3: Deep green browser-window mockup
  return (
    <div className="relative flex min-h-[290px] items-center justify-center py-4 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1">
      {/* Floating chips */}
      <div className="animate-float-slow absolute top-1 left-2 z-20 rounded-full border border-emerald-300/30 bg-emerald-400/20 px-3 py-1 text-[11px] font-semibold text-emerald-100 shadow-lg backdrop-blur-md sm:left-4">
        200 OK · REST API
      </div>
      <div className="animate-float-delayed absolute right-1 bottom-2 z-20 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-medium text-white shadow-lg backdrop-blur-md sm:right-4">
        PostgreSQL Synced
      </div>

      {/* Browser-window Mockup */}
      <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-white/20 bg-[#051B14]/85 shadow-[0_24px_50px_rgba(0,0,0,0.35)] backdrop-blur-md">
        {/* Browser Chrome */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-3.5 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          </div>
          <div className="ml-2 flex-1 rounded-md bg-black/30 px-2.5 py-1 text-[10px] text-emerald-100/75">
            app.suryakrishna.dev/workspace
          </div>
        </div>

        {/* App Canvas */}
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white">Active Deployments</span>
            <span className="rounded-full bg-[#22FF55]/20 px-2 py-0.5 text-[10px] font-semibold text-[#22FF55]">
              Live
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-[10px] text-emerald-200/70">Requests / min</p>
              <p className="mt-1 text-base font-bold text-white">1,420</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-[10px] text-emerald-200/70">Auth Sessions</p>
              <p className="mt-1 text-base font-bold text-white">384</p>
            </div>
          </div>

          <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center justify-between text-[11px] text-emerald-100/90">
              <span>GET /api/projects</span>
              <span className="text-[#22FF55]">32 ms</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-emerald-100/90">
              <span>POST /api/auth/token</span>
              <span className="text-[#22FF55]">48 ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[1100px] scroll-mt-[120px] px-5 py-20 sm:px-8 sm:py-24"
    >
      <RevealSection>
        <div className="mb-12 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Projects
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-neutral-950 sm:text-3xl">
              Software built for impact and scale.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
            Full-stack development, machine learning, and AI systems, from idea to deployment.
          </p>
        </div>
      </RevealSection>

      {/* Vertically stacked large showcase cards */}
      <div className="space-y-8 sm:space-y-10">
        {PROJECTS.map((project) => {
          const styles = THEME_STYLES[project.theme];

          return (
            <RevealSection key={project.id}>
              <article
                className={`group rounded-[32px] p-7 shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.1)] sm:p-10 lg:p-12 ${styles.card}`}
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* LEFT SIDE: Title, Problem/Solution description, Tech tags, Key stats, Action buttons */}
                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <h3
                        className={`flex items-center gap-3 text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl ${styles.title}`}
                      >
                        {project.id === 'forgeshield' && (
                          <img
                            src={`${import.meta.env.BASE_URL}assets/forgeshield-logo.png`}
                            alt="ForgeShield logo"
                            className="h-10 w-10 rounded-xl border border-amber-300/25 object-contain"
                          />
                        )}
                        {project.title}
                      </h3>

                      <p
                        className={`mt-3.5 text-[14.5px] leading-relaxed sm:text-[15px] ${styles.description}`}
                      >
                        {project.description}
                      </p>

                      {/* Tech stack pills */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-3 py-1 text-xs font-medium ${styles.tag}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key stats rows */}
                    <div className="mt-7 space-y-2.5">
                      {project.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className={`flex items-center justify-between border-b pb-2 text-xs sm:text-[13px] ${styles.statBorder}`}
                        >
                          <span className={styles.statLabel}>{stat.label}</span>
                          <span className={`font-semibold ${styles.statValue}`}>
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* GitHub & Live Demo buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${styles.primaryBtn}`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${styles.secondaryBtn}`}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    </div>
                  </div>

                  {/* RIGHT SIDE: Project screenshot or floating-element mockup */}
                  <div className="lg:col-span-6">
                    <ProjectMockup project={project} />
                  </div>
                </div>
              </article>
            </RevealSection>
          );
        })}
      </div>
    </section>
  );
};
