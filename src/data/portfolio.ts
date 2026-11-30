// ============================================================================
// PORTFOLIO PROFILE, ABOUT ME & RESUME CONFIG
// Edit your name, location, bio, skills, and resume entries here.
// (Project cards are configured at the top of src/components/Projects.tsx.)
// ============================================================================

export const PROFILE = {
  fullName: 'Surya Krishna P',
  location: 'India',
  headlineLine1: 'Engineer. Builder.',
  headlineLine2Prefix: 'with an ',
  headlineLine2Highlight: 'AI',
  headlineLine2Suffix: ' mind',
  ctaLabel: 'See my projects',
};

export const ABOUT_ME = {
  intro:
    "I'm Surya Krishna P, a Computer Science student specializing in AI & ML. I enjoy building intelligent software, solving problems with code, and turning ideas into real products.",
  lookingFor:
    'Currently deepening my foundation in neural networks, system design, and full-stack engineering—and actively looking for software engineering / AI-ML internships, open-source contributions, and collaborative builds.',
  skills: [
    'Python',
    'Java',
    'JavaScript',
    'React',
    'Machine Learning',
    'Deep Learning',
    'Data Structures & Algorithms',
    'SQL',
    'Git/GitHub',
  ],
};

export interface ResumeEntry {
  period: string;
  title: string;
  organization: string;
  details: string;
}

// Replace the placeholder resume entries below with your actual education & experience.
export const EDUCATION: ResumeEntry[] = [
  {
    period: '2023 — 2027 (Expected)',
    title: 'B.Tech / B.E. in Computer Science (AI & ML)',
    organization: 'Your University Name · India',
    details:
      'Coursework: Data Structures & Algorithms, Machine Learning, Deep Learning, Database Management Systems, Operating Systems.',
  },
];

export const EXPERIENCE: ResumeEntry[] = [
  {
    period: 'Add Dates (e.g., Summer 2026)',
    title: 'Software Engineering / AI-ML Intern (Placeholder)',
    organization: 'Company or Open-Source Organization',
    details:
      'Replace with a brief summary of what you built, improved, or shipped—e.g. APIs, ML pipelines, or frontend features.',
  },
  {
    period: 'Add Dates (e.g., 2025 — Present)',
    title: 'Open-Source Contributor / Campus Tech Builder (Placeholder)',
    organization: 'GitHub · Community Projects',
    details:
      'Replace with highlights from hackathons, coding clubs, or open-source pull requests.',
  },
];
