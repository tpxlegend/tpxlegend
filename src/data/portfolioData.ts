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
  mockupType:
    | 'pixelcraft'
    | 'zigoseries'
    | 'penzy'
    | 'pinzogo'
    | 'anonyx'
    | 'wavebits'
    | 'momemovies'
    | 'getiy'
    | 'siabrawl';
  year: string;
  role: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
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
    id: 'wavebits',
    title: 'WaveBits',
    description: 'Open-source Android music player with multi-source streaming, offline downloads, and synchronized lyrics.',
    fullDescription:
      'An open-source Android music player engineered with Kotlin, Jetpack Compose, and Material 3, paired with a dedicated web showcase. Aggregates multiple music sources with offline downloads, synchronized lyrics, glassmorphism/AMOLED themes, and Discord RPC integration.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    mockupType: 'wavebits',
    year: '2025',
    role: 'Creator & Android / Web Developer',
    highlights: [
      'Built an expressive Material 3 & AMOLED glass player interface with synchronized lyrics.',
      'Engineered multi-source audio aggregation, offline downloads, and isolated extension support.',
      'Published open-source repository alongside a responsive Vercel showcase site.',
    ],
    liveUrl: 'https://wavebits.vercel.app/',
    githubUrl: 'https://github.com/tpxlegend/WaveBits',
    featured: true,
  },
  {
    id: 'mome-movies',
    title: 'MOME Movies',
    description: 'Native Android movie & show streaming app featuring modular providers, offline downloads, and glass UI.',
    fullDescription:
      'A native Android movie and television streaming application accompanied by an official web portal. Designed around modular streaming providers, ad-free HD+ playback, offline downloads, and a dynamic glass-inspired media discovery interface.',
    stack: ['Kotlin', 'Android', 'Glass UI'],
    mockupType: 'momemovies',
    year: '2025',
    role: 'Lead Developer & UI Designer',
    highlights: [
      'Architected modular content provider pipelines with fast search and catalog browsing.',
      'Delivered ad-free HD+ streaming, offline download queues, and smooth media playback.',
      'Built a clean web landing experience deployed on Vercel alongside the GitHub repository.',
    ],
    liveUrl: 'https://mome-movies.vercel.app/',
    githubUrl: 'https://github.com/tpxlegend/mome-movies',
    featured: true,
  },
  {
    id: 'siabrawl',
    title: 'SiaBrawl',
    description: 'Fast-paced interactive browser brawl web experience with responsive controls and lively UI.',
    fullDescription:
      'An interactive browser-based brawl experience built for instant arcade play directly on the web. Combines crisp visual feedback, responsive keyboard/touch controls, and lightweight deployment on Vercel.',
    stack: ['React', 'JavaScript', 'Vercel'],
    mockupType: 'siabrawl',
    year: '2025',
    role: 'Creator & Frontend Developer',
    highlights: [
      'Designed an energetic arcade-inspired web interface tuned for desktop and mobile play.',
      'Implemented smooth frame-synced animations and responsive combat state feedback.',
      'Deployed on Vercel for instant zero-install browser access.',
    ],
    liveUrl: 'https://siabrawl.vercel.app/',
    featured: true,
  },
  {
    id: 'getiy',
    title: 'Getiy',
    description: 'Open-source Android media downloader supporting fast downloads across 1,800+ websites.',
    fullDescription:
      'A lightweight, open-source Android media downloader engineered to extract and save video and audio streams from over 1,800 supported websites directly onto mobile devices with clean format controls.',
    stack: ['Kotlin', 'Android', 'Media Engine'],
    mockupType: 'getiy',
    year: '2025',
    role: 'Creator & Android Developer',
    highlights: [
      'Built universal media link parsing supporting 1,800+ web video and audio platforms.',
      'Designed a streamlined mobile queue with resolution, audio extraction, and progress tracking.',
      'Maintained open-source releases and documentation on GitHub.',
    ],
    githubUrl: 'https://github.com/tpxlegend/Getiy',
    featured: true,
  },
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

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services does TP x STUDIO offer?',
    answer:
      'TP x STUDIO specializes in full-stack web development (React, Next.js, TypeScript, Node.js, PHP, and MySQL), responsive landing pages, interactive web apps, and cinematic video editing & motion graphics in Premiere Pro and After Effects.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does a typical project take to launch?',
    answer:
      'A focused portfolio or landing page typically ships in 1 to 2 weeks, while custom full-stack web applications take 3 to 6 weeks depending on backend integrations and interactive scope. Video and motion editing turnarounds usually range from 2 to 5 days.',
  },
  {
    id: 'faq-pricing',
    question: 'How do pricing and project milestones work?',
    answer:
      'Every engagement starts with a clear, fixed-scope or milestone-based estimate agreed upfront after our discovery call—so you always know deliverables, timelines, and costs before development begins.',
  },
  {
    id: 'faq-revisions',
    question: 'What does communication and revision feedback look like?',
    answer:
      'You work directly with Tayan Patra from concept through launch. You receive live staging preview links at each milestone with dedicated revision rounds to fine-tune layout, animations, responsiveness, and copy.',
  },
  {
    id: 'faq-tech-hosting',
    question: 'Do you handle hosting, domains, and SEO setup?',
    answer:
      'Yes. Production builds are deployed with clean GitHub version control, zero-downtime Vercel or custom server hosting, SSL, Open Graph metadata, and Lighthouse performance optimization out of the box.',
  },
  {
    id: 'faq-support',
    question: 'Do you provide post-launch support and updates?',
    answer:
      'Absolutely. After launch, TP x STUDIO offers ongoing maintenance, UI refinements, new feature additions, and video/creative updates whenever your product or brand grows.',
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
    discord: 'https://discord.gg/h6RNyJ3H',
    discordCommunity: 'https://discord.gg/naHMrvT72j',
    email: 'mailto:captainbl1z3.in@gmail.com',
  },
};

