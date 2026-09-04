/**
 * TP x STUDIO — Dynamic SEO & Meta Tag Management Engine
 * Dynamically synchronizes document title, meta descriptions, keywords,
 * OpenGraph, Twitter Cards, Canonical links, and Structured Data
 * based on the active section in view.
 */

export interface SectionSeoConfig {
  id: string;
  title: string;
  description: string;
  keywords: string;
  category: string;
  path: string;
}

export const STUDIO_SECTION_SEO: Record<string, SectionSeoConfig> = {
  hero: {
    id: 'hero',
    title: 'TP x STUDIO — Elite Web Development, UI/UX Design & Digital Products',
    description: 'Official digital platform for TP x STUDIO (tpxstudio.vercel.app). High-performance Web Development, bespoke Figma UI/UX Design Systems, and idea-to-launch engineering.',
    keywords: 'TP x STUDIO, TPX STUDIO, tpxstudio.vercel.app, web development, UI UX design, full stack developer, react developer, nextjs studio, bespoke software, digital studio',
    category: 'Digital Studio Overview',
    path: '#hero',
  },
  services: {
    id: 'services',
    title: 'Services & Solutions — Full-Stack Web Development & UI/UX Systems | TP x STUDIO',
    description: 'Explore production-grade digital services from TP x STUDIO: Full-Stack Web Apps, Scalable API Architecture, Bespoke UI/UX Design Systems, and Idea-to-Launch Incubation.',
    keywords: 'web development services, custom web apps, Figma UI UX design, next.js agency, full stack architecture, digital product development, high-converting design systems',
    category: 'Development & Design Services',
    path: '#services',
  },
  projects: {
    id: 'projects',
    title: 'Shipped Flagships & Portfolio — Production Web Apps & Systems | TP x STUDIO',
    description: 'Explore live web applications, design systems, and digital platforms engineered and deployed by TP x STUDIO. High performance, zero latency, verified codebases.',
    keywords: 'portfolio, shipped projects, web apps portfolio, TP x STUDIO case studies, react showcase, production software showcase, live apps',
    category: 'Client Flagships & Portfolio',
    path: '#projects',
  },
  'sample-preview': {
    id: 'sample-preview',
    title: 'Sample Preview & Live Deployments — 13 Interactive Website Previews | TP x STUDIO',
    description: 'Explore 13 live interactive website previews, client prototypes, and digital platforms engineered by TP x STUDIO including Sample Preview (Iota, V2 through V12) and TPX Legend Flagship.',
    keywords: 'sample preview, live website preview, sample-preview-iota, sample-preview2, sample-preview3, sample-preview4, sample-preview5, sample-preview6, sample-preview7, sample-preview8, sample-preview9, sample-preview10, sample-preview11, sample-preview12, tpxlegend, vercel app preview, react demo, responsive website showcase, live iframe demo',
    category: 'Live Sample Previews',
    path: '#sample-preview',
  },
  'idea-to-launch': {
    id: 'idea-to-launch',
    title: 'Idea to Launch Pipeline — 6-Phase Incubation & Product Estimator | TP x STUDIO',
    description: 'Turn raw concepts into market-ready digital flagships with TP x STUDIO\'s 6-phase incubation framework: Discovery, Architecture, Prototype, Build, Audit, and Scale.',
    keywords: 'idea to launch, startup incubation, MVP development, product launch framework, agile software engineering, project commission estimator',
    category: 'Product Incubation & Launch Pipeline',
    path: '#idea-to-launch',
  },
  'web-development': {
    id: 'web-development',
    title: 'Custom Web Development — Next.js, React, TypeScript & Edge Speed | TP x STUDIO',
    description: 'Engineered for 100/100 Core Web Vitals: SSR, Edge APIs, strict TypeScript safety, database optimization, and high-concurrency cloud architecture by TP x STUDIO.',
    keywords: 'custom web development, nextjs development, react typescript, core web vitals, full stack web apps, performant frontend, backend APIs',
    category: 'Full-Stack Web Engineering',
    path: '#web-development',
  },
  'design-uiux': {
    id: 'design-uiux',
    title: 'UI/UX Design Systems — Figma, Micro-Interactions & Conversion UX | TP x STUDIO',
    description: 'Bespoke UI/UX design tokens, micro-interactions, responsive typography hierarchies, wireframe audits, and conversion-focused design systems by TP x STUDIO.',
    keywords: 'UI UX design systems, figma design agency, conversion rate design, micro-interactions, responsive UI, accessible design systems, design tokens',
    category: 'UI/UX & Product Design Systems',
    path: '#design-uiux',
  },
  'our-stack': {
    id: 'our-stack',
    title: 'Technology Stack & Isometric Architecture — Modern Cloud & React | TP x STUDIO',
    description: 'Explore TP x STUDIO\'s battle-tested technology stack: Next.js, React 19, TypeScript, Tailwind CSS, Python AI pipelines, Rust microservices, and Cloud Run infrastructure.',
    keywords: 'tech stack, cloud architecture, typescript, react, rust, python, tailwind css, postgresql, modern software stack, isometric stack',
    category: 'Technology Stack & Infrastructure',
    path: '#our-stack',
  },
  about: {
    id: 'about',
    title: 'Studio Origin & Philosophy — The TP x STUDIO Craft Manifesto | TP x STUDIO',
    description: 'Learn about TP x STUDIO\'s engineering ethos: Radical transparency, obsession with performance, zero fluff, and pristine digital craftsmanship.',
    keywords: 'about TP x STUDIO, studio origin, engineering philosophy, developer story, digital craftsman, software craftsmanship, TPX Manifesto',
    category: 'Studio Origin & Manifesto',
    path: '#about',
  },
  playground: {
    id: 'playground',
    title: 'Tactical Interactive Sandbox — WebGL, Physics & Real-Time Demos | TP x STUDIO',
    description: 'Test interactive physics simulations, particle dynamics, spatial canvases, and real-time audio synthesizers directly in the TP x STUDIO tactical sandbox.',
    keywords: 'interactive sandbox, webgl demo, physics engine, particle canvas, audio synthesizer, creative coding sandbox, real-time audio',
    category: 'Interactive Tactical Sandbox',
    path: '#playground',
  },
  contact: {
    id: 'contact',
    title: 'Connect & Dispatch Commission — Book Your Digital Flagship | TP x STUDIO',
    description: 'Initiate a project commission with TP x STUDIO. Direct inbox dispatch for custom web applications, Figma UI/UX design systems, and MVP development.',
    keywords: 'contact TP x STUDIO, hire developer, hire UI UX designer, commission project, book web developer, direct dispatch, studio contact',
    category: 'Commission & Direct Dispatch',
    path: '#contact',
  },
};

const BASE_URL = 'https://tpxstudio.vercel.app';

/**
 * Helper to update or create a meta tag dynamically
 */
function setMetaTag(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let element = document.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrVal);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Helper to update canonical link
 */
function setCanonicalUrl(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

/**
 * Helper to update or inject JSON-LD Breadcrumbs for Search Engines
 */
function updateStructuredData(seo: SectionSeoConfig) {
  const SCRIPT_ID = 'tpx-dynamic-section-schema';
  let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}/#${seo.id}`,
    url: `${BASE_URL}/#${seo.id}`,
    name: seo.title,
    description: seo.description,
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: 'TP x STUDIO',
      url: BASE_URL,
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: BASE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: seo.category,
          item: `${BASE_URL}/#${seo.id}`,
        },
      ],
    },
  };

  script.textContent = JSON.stringify(structuredData);
}

/**
 * Main SEO updater function.
 * Smoothly updates page title, standard meta tags, OpenGraph, Twitter cards,
 * and canonical hash without disrupting scroll position.
 */
export function updateActiveSectionSeo(sectionId: string, updateUrlHash = false): void {
  const seo = STUDIO_SECTION_SEO[sectionId] || STUDIO_SECTION_SEO.hero;

  // 1. Update Document Title
  if (document.title !== seo.title) {
    document.title = seo.title;
  }

  // 2. Update Standard Meta Tags
  setMetaTag('meta[name="description"]', 'name', 'description', seo.description);
  setMetaTag('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
  setMetaTag('meta[name="title"]', 'name', 'title', seo.title);

  // 3. Update Open Graph Tags
  const fullUrl = `${BASE_URL}/${sectionId === 'hero' ? '' : '#' + sectionId}`;
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', fullUrl);

  // 4. Update Twitter Card Tags
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
  setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', fullUrl);

  // 5. Update Canonical Link
  setCanonicalUrl(fullUrl);

  // 6. Update JSON-LD Structured Data
  updateStructuredData(seo);

  // 7. Sync Browser History URL without trigger jump
  if (updateUrlHash && typeof window !== 'undefined' && window.history?.replaceState) {
    const targetHash = sectionId === 'hero' ? ' ' : `#${sectionId}`;
    if (window.location.hash !== (sectionId === 'hero' ? '' : `#${sectionId}`)) {
      window.history.replaceState(null, '', targetHash.trim() || window.location.pathname);
    }
  }
}
