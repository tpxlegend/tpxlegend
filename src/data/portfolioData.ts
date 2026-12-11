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
  { label: 'Interactive UI Systems', icon: 'code' },
  { label: 'Fast Learner', icon: 'book' },
  { label: 'Clean Architecture', icon: 'team' },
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
    id: 'kotlin',
    name: 'Kotlin & Android',
    category: 'Mobile (Android)',
    experience: '2+ years',
    summary: 'Jetpack Compose, Material 3, Native Android SDK, and offline media storage.',
  },
  {
    id: 'nextjs',
    name: 'Next.js & Angular',
    category: 'Frontend Web',
    experience: '2+ years',
    summary: 'Modern web frameworks, Vite bundling, SSR/SSG, and modular component architecture.',
  },
  {
    id: 'restapi',
    name: 'REST APIs & Providers',
    category: 'Backend & Data',
    experience: '3+ years',
    summary: 'Node.js, PHP, MySQL, RESTful endpoints, and modular provider architectures.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind & Bootstrap',
    category: 'Styling',
    experience: '3+ years',
    summary: 'Responsive design systems, clean UI hierarchy, smooth motion, and adaptive theming.',
  },
  {
    id: 'vercel',
    name: 'Vercel & CI/CD',
    category: 'Tools & Hosting',
    experience: '3+ years',
    summary: 'Automated CI/CD deployment workflows, edge caching, and reliable cloud hosting.',
  },
  {
    id: 'devtools',
    name: 'UI/UX & Performance',
    category: 'Engineering',
    experience: '3+ years',
    summary: 'Core Web Vitals tuning, modular code structure, and real-world performance optimization.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wavebits',
    title: 'WaveBits Music',
    description: 'Open-source, multi-source Android music player built with Kotlin, Jetpack Compose, and Material 3.',
    fullDescription:
      'Open-source, multi-source Android music player built with Kotlin, Jetpack Compose, and Material 3—featuring fluid glassmorphism animations, high-speed playback, synchronized lyrics, and offline downloads.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    mockupType: 'wavebits',
    year: '2025',
    role: 'Creator & Android Developer',
    highlights: [
      'Built an expressive Material 3 & glassmorphism player interface with fluid animations.',
      'Engineered multi-source audio aggregation, high-speed playback, and offline downloads.',
      'Published open-source repository alongside a responsive Vercel showcase site.',
    ],
    liveUrl: 'https://wavebits.vercel.app/',
    githubUrl: 'https://github.com/tpxlegend/WaveBits-Music',
    featured: true,
  },
  {
    id: 'mome-movies',
    title: 'MOME Movies',
    description: 'Native Android movie, anime, and TV series streaming app with modular providers and offline downloads.',
    fullDescription:
      'Native Android movie, anime, and TV series streaming application engineered with Kotlin and Jetpack Compose, supporting modular content providers, torrent streaming, and offline downloads alongside an official web portal.',
    stack: ['Kotlin', 'Jetpack Compose', 'Modular Providers'],
    mockupType: 'momemovies',
    year: '2025',
    role: 'Lead Android & Web Developer',
    highlights: [
      'Architected modular content provider pipelines supporting movies, anime, and TV series.',
      'Delivered torrent streaming, ad-free HD+ playback, and offline download queues.',
      'Built a clean web landing experience deployed on Vercel alongside the GitHub repository.',
    ],
    liveUrl: 'https://mome-movies.vercel.app/',
    githubUrl: 'https://github.com/tpxlegend/MOME-Movies',
    featured: true,
  },
  {
    id: 'siabrawl',
    title: 'SiaBrawl',
    description: 'Fast-paced browser-based brawler web game with responsive controls and real-time arena mechanics.',
    fullDescription:
      'Fast-paced browser-based brawler web game engineered with responsive controls, real-time arena mechanics, and lightweight frontend rendering for instant online play.',
    stack: ['React', 'JavaScript', 'Vercel'],
    mockupType: 'siabrawl',
    year: '2025',
    role: 'Creator & Frontend Developer',
    highlights: [
      'Designed an energetic arcade-inspired web arena tuned for desktop and mobile play.',
      'Implemented smooth frame-synced animations and responsive real-time combat controls.',
      'Deployed on Vercel for instant zero-install browser access.',
    ],
    liveUrl: 'https://siabrawl.vercel.app/',
    featured: true,
  },
  {
    id: 'getiy',
    title: 'Getiy',
    description: 'Native Kotlin media downloader supporting 1,800+ platforms with direct extraction and inline clip trimming.',
    fullDescription:
      'Native Kotlin media downloader supporting 1,800+ platforms (YouTube, TikTok, Instagram, X/Twitter, Reddit, SoundCloud) with direct on-device extraction, format/quality selection, and inline clip trimming.',
    stack: ['Kotlin', 'Android', 'Media Engine'],
    mockupType: 'getiy',
    year: '2025',
    role: 'Creator & Android Developer',
    highlights: [
      'Built universal media link parsing supporting 1,800+ platforms directly on-device.',
      'Engineered format/quality selection, audio extraction, and inline clip trimming.',
      'Maintained open-source releases and documentation on GitHub.',
    ],
    githubUrl: 'https://github.com/tpxlegend/Getiy',
    featured: true,
  },
  {
    id: 'pixel-craft',
    title: 'PixelCraft Art',
    description: 'Browser-based creative studio built for canvas manipulation and streamlined digital design workflows.',
    fullDescription:
      'Browser-based creative studio built for canvas manipulation, visual editing, and streamlined digital design workflows directly in the web client without heavy desktop software.',
    stack: ['React', 'TypeScript', 'HTML5 Canvas'],
    mockupType: 'pixelcraft',
    year: '2025',
    role: 'Full-Stack Web Developer',
    highlights: [
      'Engineered an accessible browser-based canvas workspace with real-time previews.',
      'Built responsive canvas manipulation controls, filters, and export workflows.',
      'Optimized rendering performance for smooth zero-lag creative adjustments.',
    ],
    liveUrl: 'https://pixelcraftart.vercel.app/',
    featured: true,
  },
  {
    id: 'zigo-series',
    title: 'ZIGO SERIES',
    description: 'Streaming-directory web platform with structured catalog browsing and search filtering.',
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
    id: 'android-opensource',
    period: '2022 – Present',
    role: 'Android & Open-Source Developer',
    company: 'Kotlin & Jetpack Compose',
    description: 'Engineered native Android apps, modular architectures, and open-source tools on GitHub.',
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
    description: 'Decode the vision & goals.',
    detail: 'Clarify project goals, audience needs, and technical direction before writing a single line of code.',
    icon: 'discover',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Shape interfaces people love.',
    detail: 'Craft responsive layouts, clean component hierarchy, and intuitive user flows built to convert.',
    icon: 'design',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Engineer fast, clean code.',
    detail: 'Write modular React, TypeScript, Node.js, PHP, MySQL, and Kotlin code built for real-world scale.',
    icon: 'develop',
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'Ship fast, test everything.',
    detail: 'Verify cross-device responsiveness, speed, and zero-downtime production hosting on Vercel.',
    icon: 'deploy',
  },
  {
    number: '05',
    title: 'Improve',
    description: 'Polish speed & scale effortlessly.',
    detail: 'Iterate based on feedback, tune Core Web Vitals, and ship seamless feature updates.',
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
      'TP x STUDIO specializes in full-stack web development (React, Next.js, TypeScript, Node.js, PHP, and MySQL), native Android development with Kotlin & Jetpack Compose, REST API architecture, responsive landing pages, and interactive web applications.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does a typical project take to launch?',
    answer:
      'A focused portfolio or landing page typically ships in 1 to 2 weeks, while custom full-stack web applications or Android apps take 3 to 6 weeks depending on backend integrations, database design, and interactive scope.',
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
      'Absolutely. After launch, TP x STUDIO offers ongoing maintenance, performance tuning, security updates, API integrations, and new feature development whenever your product grows.',
  },
];

export const CONTACT_INFO = {
  brandShort: 'TP',
  studioName: 'TP x STUDIO',
  name: 'Tayan Patra',
  firstName: 'Tayan',
  lastName: 'Patra',
  title: 'Full-Stack Web & Android Developer',
  tagline: 'WEB DEVELOPER • ANDROID BUILDER • CREATIVE CODER',
  email: 'captainbl1z3.in@gmail.com',
  phone: '+91 7047336254',
  whatsappNumber: '917047336254',
  location: 'West Bengal, India',
  portfolioUrl: 'https://tpxstudio.runs-on.dev',
  socials: {
    github: 'https://github.com/tpxlegend',
    discord: 'https://discord.gg/h6RNyJ3H',
    discordCommunity: 'https://discord.gg/naHMrvT72j',
    whatsapp:
      'https://wa.me/917047336254?text=Hi%20Tayan%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!',
    email: 'mailto:captainbl1z3.in@gmail.com',
  },
};

export interface CvProjectEntry {
  name: string;
  type: string;
  description: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const CV_DATA = {
  eyebrow: 'WEB DEVELOPER • ANDROID BUILDER • CREATIVE CODER',
  heroIntro:
    'Full-stack web developer and native Android builder at TP x STUDIO focused on crafting fast, modern websites, scalable applications, and polished user experiences.',
  aboutRole: 'Full-Stack Web & Native Android Developer (TP x STUDIO)',
  aboutBio:
    'I enjoy turning ideas into real, production-ready software—ranging from responsive web platforms and interactive browser experiences to open-source native Android applications built with Kotlin and Jetpack Compose. Working across both frontend interfaces and backend architecture, I prioritize clean UI design, smooth motion, modular code structure, and reliable real-world performance.',
  stats: [
    { label: 'Availability', value: '24/7', sub: 'Building & shipping' },
    { label: 'Experience', value: '3+ yrs', sub: 'Web & app development' },
    { label: 'Track Record', value: '50+', sub: 'Projects & live demos built' },
  ],
  skillCategories: [
    {
      category: 'Frontend Web',
      stack: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'Angular',
        'Vite',
        'Tailwind CSS',
        'Bootstrap',
      ],
    },
    {
      category: 'Backend & Data',
      stack: ['Node.js', 'PHP', 'MySQL', 'REST APIs', 'Modular Provider Architecture'],
    },
    {
      category: 'Mobile (Android)',
      stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Native Android SDK', 'Offline Media Storage'],
    },
    {
      category: 'Tools & Hosting',
      stack: ['Git', 'GitHub', 'Vercel', 'CI/CD Deployment Workflows'],
    },
  ],
  selectedProjects: [
    {
      name: 'WaveBits Music',
      type: 'Android app',
      description:
        'Open-source, multi-source Android music player built with Kotlin, Jetpack Compose, and Material 3—featuring fluid glassmorphism animations, high-speed playback, and offline downloads.',
      githubUrl: 'https://github.com/tpxlegend/WaveBits-Music',
    },
    {
      name: 'MOME Movies',
      type: 'Android app',
      description:
        'Native Android movie, anime, and TV series streaming application engineered with Kotlin and Jetpack Compose, supporting modular content providers, torrent streaming, and offline downloads.',
      liveUrl: 'https://mome-movies.vercel.app/',
      githubUrl: 'https://github.com/tpxlegend/MOME-Movies',
    },
    {
      name: 'Getiy',
      type: 'Android app',
      description:
        'Native Kotlin media downloader supporting 1,800+ platforms (YouTube, TikTok, Instagram, X/Twitter, Reddit, SoundCloud) with direct on-device extraction, format/quality selection, and inline clip trimming.',
      githubUrl: 'https://github.com/tpxlegend/Getiy',
    },
    {
      name: 'TP x STUDIO',
      type: 'Portfolio',
      description:
        'Creative web development studio and personal portfolio showcasing web engineering services, design process, interactive live demos, and selected software releases.',
      liveUrl: 'https://tpxstudio.runs-on.dev/',
      githubUrl: 'https://github.com/tpxlegend',
    },
    {
      name: 'SiaBrawl',
      type: 'Web game',
      description:
        'Fast-paced browser-based brawler web game engineered with responsive controls, real-time arena mechanics, and lightweight frontend rendering for instant online play.',
      liveUrl: 'https://siabrawl.vercel.app/',
    },
    {
      name: 'PixelCraft Art',
      type: 'Web app',
      description:
        'Browser-based creative studio built for canvas manipulation, visual editing, and streamlined digital design workflows directly in the web client.',
      liveUrl: 'https://pixelcraftart.vercel.app/',
    },
    {
      name: 'ZIGO SERIES',
      type: 'Web platform',
      description:
        'Streaming-directory style web platform featuring structured catalog browsing, search filtering, and responsive media discovery across desktop and mobile viewports.',
      liveUrl: 'https://zigoseries.vercel.app/',
    },
    {
      name: 'Penzy',
      type: 'Web game',
      description:
        'Interactive online pen-fight game concept designed around physics-inspired turns, quick sessions, and responsive browser interaction.',
      liveUrl: 'https://penzy.vercel.app/',
    },
    {
      name: 'Anonyx',
      type: 'Social app',
      description:
        'Lightweight anonymous chat application focused on low-friction real-time messaging, clean conversational UI, and privacy-first social interaction.',
      liveUrl: 'https://anonyx.vercel.app/',
    },
    {
      name: 'Pinzo Go',
      type: 'Web project',
      description:
        'Experimental web product built to test rapid UI prototyping, modern frontend patterns, and end-to-end cloud deployment workflows.',
      liveUrl: 'https://pinzo-go.vercel.app/',
    },
  ] as CvProjectEntry[],
  experience: {
    title: 'Independent Developer & Founder — TP x STUDIO',
    duration: '3+ years',
    subtitle: 'Full-Stack Web Applications • Native Android Apps • Open-Source Software',
    summary:
      'End-to-end product engineering across web and mobile ecosystems, taking concepts from initial UI architecture through backend integration, testing, and cloud deployment.',
    bullets: [
      {
        heading: 'Full-Stack Web Engineering',
        detail:
          'Architecting responsive, high-speed web applications and interactive demos using React, Next.js, TypeScript, Tailwind CSS, Node.js, PHP, and MySQL.',
      },
      {
        heading: 'Native Android Development',
        detail:
          'Building and maintaining open-source Kotlin and Jetpack Compose applications (WaveBits Music, MOME Movies, Getiy) featuring Material 3 design, modular provider systems, and offline caching.',
      },
      {
        heading: 'Product & Deployment Craft',
        detail:
          'Managing version control, open-source documentation, and automated production deployments via Git, GitHub, and Vercel.',
      },
    ],
  },
  cta: {
    heading: "Have an idea? Let's build it.",
    body: 'Open to freelance web projects, Android app collaborations, open-source contributions, and developer roles. Explore more repositories at github.com/tpxlegend.',
  },
};

