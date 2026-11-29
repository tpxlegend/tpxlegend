export interface SkillItem {
  id: string;
  name: string;
  category: string;
  experience: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  stack: string[];
  mockupType: 'pixelcraft' | 'zigoseries' | 'penzy' | 'pinzogo' | 'anonyx';
  year: string;
  role: string;
  highlights: string[];
  liveUrl: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  icon: 'briefcase' | 'code' | 'user';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
  icon: 'discover' | 'design' | 'develop' | 'deploy' | 'improve';
}

export interface TraitItem {
  label: string;
  icon: 'lightbulb' | 'target' | 'code' | 'book' | 'team' | 'curious';
}

export const ABOUT_TRAITS: TraitItem[] = [
  { label: 'Creative Problem Solver', icon: 'lightbulb' },
  { label: 'Attention to Detail', icon: 'target' },
  { label: 'Interactive UI & Motion', icon: 'code' },
  { label: 'Fast Learner', icon: 'book' },
  { label: 'Visual Storyteller', icon: 'team' },
  { label: '50+ Projects Shipped', icon: 'curious' },
];

export const PRIMARY_SKILLS: SkillItem[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Language',
    experience: '3+ years',
    summary: 'ES2024+, interactive DOM/Canvas engines, browser APIs, and modular web logic.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Language',
    experience: '3+ years',
    summary: 'Strict end-to-end typing across React interfaces, API clients, and components.',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    experience: '3+ years',
    summary: 'Responsive component systems, custom hooks, animations, and polished UI.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    experience: '3+ years',
    summary: 'REST API integration, backend services, real-time messaging, and tooling.',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend',
    experience: '3+ years',
    summary: 'Server-side web backends, authentication flows, and dynamic database routing.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    experience: '3+ years',
    summary: 'Structured relational schemas, query optimization, and scalable data storage.',
  },
  {
    id: 'htmlcss',
    name: 'HTML5 & CSS3',
    category: 'Frontend',
    experience: '3+ years',
    summary: 'Semantic markup, Tailwind CSS, fluid responsive grids, and micro-interactions.',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'Workflow',
    experience: '3+ years',
    summary: 'Version control, open-source repositories, and Vercel production deployments.',
  },
];

export const MORE_SKILLS: SkillItem[] = [
  {
    id: 'premiere',
    name: 'Premiere Pro',
    category: 'Video Editing',
    experience: '3+ years',
    summary: 'Cinematic editing, color correction & grading, pacing, and short-form content.',
  },
  {
    id: 'aftereffects',
    name: 'After Effects',
    category: 'Motion Graphics',
    experience: '3+ years',
    summary: 'Motion graphics, visual effects, custom transitions, and kinetic storytelling.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Full-Stack',
    experience: '2+ years',
    summary: 'App Router, server rendering, fast static generation, and SEO optimization.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Styling',
    experience: '3+ years',
    summary: 'Rapid UI architecture, consistent spacing scales, and adaptive theming.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Deployment',
    experience: '3+ years',
    summary: 'Zero-downtime global hosting, edge caching, and 100/100 Lighthouse tuning.',
  },
  {
    id: 'devtools',
    name: 'UI/UX & DevTools',
    category: 'Craft',
    experience: '3+ years',
    summary: 'Performance profiling, responsive device auditing, and interactive prototyping.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pixel-craft',
    title: 'Pixel Craft',
    description: 'Online photo editing studio focused on an accessible digital editing experience.',
    fullDescription:
      'A modern web-based creative photo editing studio designed to give creators instant browser-based editing controls, color adjustments, and responsive canvas tools without heavy desktop software.',
    stack: ['React', 'TypeScript', 'HTML5 Canvas'],
    mockupType: 'pixelcraft',
    year: '2025',
    role: 'Full-Stack Web Developer',
    highlights: [
      'Engineered an accessible browser-based photo editing workspace with real-time previews.',
      'Built responsive canvas controls, filters, and export workflows for desktop and mobile.',
      'Optimized rendering performance for smooth zero-lag creative adjustments.',
    ],
    liveUrl: 'https://pixelcraftart.vercel.app/',
    featured: true,
  },
  {
    id: 'zigo-series',
    title: 'Zigo Series',
    description: 'Modern streaming-directory web platform with organized content discovery.',
    fullDescription:
      'A sleek streaming-directory platform engineered with a clean catalog architecture, fast category filtering, and responsive card layouts built for effortless content discovery across devices.',
    stack: ['JavaScript', 'React', 'CSS3'],
    mockupType: 'zigoseries',
    year: '2025',
    role: 'Lead Developer & UI Designer',
    highlights: [
      'Designed a polished dark-accented streaming directory with intuitive content browsing.',
      'Built fast client-side filtering and responsive media cards optimized for mobile and 4K.',
      'Deployed on Vercel with sub-second page transitions and clean SEO structure.',
    ],
    liveUrl: 'https://zigoseries.vercel.app/',
    featured: true,
  },
  {
    id: 'penzy',
    title: 'Penzy',
    description: 'Interactive browser-based online penfight game with a modern gaming UI.',
    fullDescription:
      'An interactive browser-based penfight gaming web app pairing tactile physics-inspired gameplay with a snappy, modern interface for quick head-to-head fun.',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    mockupType: 'penzy',
    year: '2024',
    role: 'Creator & Developer',
    highlights: [
      'Crafted smooth browser game physics, turn mechanics, and responsive touch/mouse controls.',
      'Designed an energetic gaming UI with crisp animations and instant replayability.',
      'Delivered lightweight asset loading for instant play directly in the browser.',
    ],
    liveUrl: 'https://penzy.vercel.app/',
    featured: true,
  },
  {
    id: 'pinzo-go',
    title: 'Pinzo Go',
    description: 'Modern web application focused on responsive design and clean usability.',
    fullDescription:
      'A modern responsive web application built around streamlined interactive workflows, crisp visual hierarchy, and reliable cross-device performance.',
    stack: ['React', 'TypeScript', 'CSS3'],
    mockupType: 'pinzogo',
    year: '2024',
    role: 'Full-Stack Developer',
    highlights: [
      'Built fluid mobile, tablet, and desktop layouts with accessible interactive components.',
      'Focused on snappy transitions and clean user onboarding.',
    ],
    liveUrl: 'https://pinzo-go.vercel.app/',
    featured: false,
  },
  {
    id: 'anonyx',
    title: 'Anonyx',
    description: 'Anonymous chatting web app designed around a simple, responsive interface.',
    fullDescription:
      'An anonymous communication web platform engineered with clean messaging views, backend session handling, and a distraction-free mobile-friendly interface.',
    stack: ['Node.js', 'JavaScript', 'MySQL'],
    mockupType: 'anonyx',
    year: '2024',
    role: 'Full-Stack Developer',
    highlights: [
      'Engineered real-time message flows backed by Node.js and structured MySQL storage.',
      'Designed an uncluttered, privacy-conscious chat interface for fast conversations.',
    ],
    liveUrl: 'https://anonyx.vercel.app/',
    featured: false,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tpx-studio',
    period: '2023 – Present',
    role: 'Full-Stack Web Developer',
    company: 'TP x STUDIO',
    description: 'Developed and deployed 50+ modern websites, web apps, and interactive tools.',
    icon: 'briefcase',
  },
  {
    id: 'video-editor',
    period: '2022 – Present',
    role: 'Video Editor & Motion Artist',
    company: 'Premiere Pro & After Effects',
    description: 'Crafted cinematic edits, motion graphics, color grading, and visual effects.',
    icon: 'code',
  },
  {
    id: 'freelance',
    period: '2021 – 2023',
    role: 'Independent Developer',
    company: 'Self Employed',
    description: 'Built full-stack React, Node.js, PHP, and MySQL projects from concept to launch.',
    icon: 'user',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the idea deeply.',
    detail: 'Clarify project goals, audience needs, and creative direction before building.',
    icon: 'discover',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Craft intuitive UI & motion.',
    detail: 'Shape responsive layouts, visual hierarchy, and interactive user flows.',
    icon: 'design',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build frontend & backend systems.',
    detail: 'Write clean React, TypeScript, Node.js, PHP, and MySQL code with polish.',
    icon: 'develop',
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'Optimize, test and launch.',
    detail: 'Verify cross-device responsiveness, speed, and production hosting on Vercel.',
    icon: 'deploy',
  },
  {
    number: '05',
    title: 'Improve',
    description: 'Refine visuals and performance.',
    detail: 'Iterate based on feedback, polish animations, and keep every detail sharp.',
    icon: 'improve',
  },
];

export interface LiveDemoItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  liveUrl: string;
  stack: string[];
  description: string;
  highlights: string[];
  year: string;
}

export const LIVE_DEMOS: LiveDemoItem[] = [
  {
    id: 'pixel-craft',
    title: 'Pixel Craft Studio',
    tagline: 'Online Photo Editing & Creative Canvas Studio',
    category: 'Creative Tool',
    liveUrl: 'https://pixelcraftart.vercel.app/',
    stack: ['React', 'TypeScript', 'HTML5 Canvas', 'Tailwind CSS'],
    description:
      'Interactive browser-based photo editing workspace with real-time filter pipelines, color grading sliders, and instant canvas export.',
    highlights: [
      'Real-time non-destructive image adjustment sliders',
      'Zero-latency HTML5 Canvas rendering pipeline',
      'Responsive desktop and mobile editing interface',
    ],
    year: '2025',
  },
  {
    id: 'zigo-series',
    title: 'Zigo Series',
    tagline: 'Modern Streaming Directory & Content Discovery Platform',
    category: 'Streaming Platform',
    liveUrl: 'https://zigoseries.vercel.app/',
    stack: ['React', 'JavaScript', 'CSS3', 'Vercel'],
    description:
      'High-speed streaming directory engineered with instant search, category filtering, and responsive media cards.',
    highlights: [
      'Instant client-side search and genre filtering',
      'Adaptive grid layout for mobile, tablet, and desktop',
      'Sub-second navigation transitions',
    ],
    year: '2025',
  },
  {
    id: 'penzy',
    title: 'Penzy Arena',
    tagline: 'Interactive Browser-Based Penfight Game',
    category: 'Web Game',
    liveUrl: 'https://penzy.vercel.app/',
    stack: ['JavaScript', 'HTML5 Physics', 'CSS3'],
    description:
      'Tactile turn-based penfight game built for the browser with custom collision physics, power meters, and instant rematch loops.',
    highlights: [
      'Custom 2D impulse and friction physics engine',
      'Turn-based local multiplayer & bot opponent modes',
      'Smooth 60fps canvas animation loop',
    ],
    year: '2024',
  },
  {
    id: 'pinzo-go',
    title: 'Pinzo Go',
    tagline: 'Responsive Interactive Web Application',
    category: 'Web App',
    liveUrl: 'https://pinzo-go.vercel.app/',
    stack: ['React', 'TypeScript', 'CSS3'],
    description:
      'Modern interactive web application showcasing clean user flows, fluid micro-interactions, and cross-device responsiveness.',
    highlights: [
      'Fluid responsive layout across all breakpoints',
      'Clean component architecture & state management',
      'Optimized Lighthouse performance metrics',
    ],
    year: '2024',
  },
  {
    id: 'anonyx',
    title: 'Anonyx Chat',
    tagline: 'Anonymous Real-Time Messaging Web App',
    category: 'Communication',
    liveUrl: 'https://anonyx.vercel.app/',
    stack: ['Node.js', 'JavaScript', 'MySQL'],
    description:
      'Privacy-first anonymous messaging application featuring distraction-free conversation threads and fast session routing.',
    highlights: [
      'Low-latency message delivery architecture',
      'Zero-friction anonymous session onboarding',
      'Clean mobile-first chat interface',
    ],
    year: '2024',
  },
];

export const CONTACT_INFO = {
  brandShort: 'TP',
  studioName: 'TP x STUDIO',
  name: 'Tayan Patra',
  firstName: 'Tayan',
  lastName: 'Patra',
  title: 'Full-Stack Web Developer & Video Editor',
  email: 'captainbl1z3.in@gmail.com',
  phone: '+91 7047336254',
  location: 'West Bengal, India',
  portfolioUrl: 'https://tpxstudio.vercel.app',
  socials: {
    github: 'https://github.com/tpxlegend',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    email: 'mailto:captainbl1z3.in@gmail.com',
  },
};

