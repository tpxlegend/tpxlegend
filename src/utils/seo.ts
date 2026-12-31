/**
 * TP x STUDIO — Dynamic SEO & Meta Tag Management Engine
 * Keeps document title, meta descriptions, OpenGraph, Twitter Cards,
 * and canonical tags synchronized across tpxstudio.runs-on.dev and tpxstudio.vercel.app.
 */

export interface SectionSeoConfig {
  id: string;
  title: string;
  description: string;
  keywords: string;
  category: string;
}

const CANONICAL_BASE_URL = 'https://tpxstudio.runs-on.dev';

export const STUDIO_SECTION_SEO: Record<string, SectionSeoConfig> = {
  home: {
    id: 'home',
    title: 'Tayan Patra — Full-Stack Web & Android Developer',
    description:
      'Tayan Patra (TP x STUDIO) is a Full-Stack Web & Android Developer crafting fast React, Next.js, Node.js web apps and Kotlin Android apps. Explore 50+ projects.',
    keywords:
      'Tayan Patra, TP x STUDIO, Full-Stack Web Developer, Android Developer, Kotlin, Jetpack Compose, React, Next.js, TypeScript, Node.js, PHP, MySQL',
    category: 'Home',
  },
  about: {
    id: 'about',
    title: 'About Tayan Patra — Full-Stack Web & Android Developer | TP x STUDIO',
    description:
      'Meet Tayan Patra (tpxlegend), Full-Stack Web & Native Android Developer with 3+ years of experience and 50+ shipped software projects.',
    keywords: 'About Tayan Patra, TP x STUDIO founder, Kotlin developer India, React developer West Bengal',
    category: 'About',
  },
  skills: {
    id: 'skills',
    title: 'Skills & Tech Stack — React, Next.js, Node.js, Kotlin | Tayan Patra',
    description:
      'Explore Tayan Patra’s full-stack and mobile engineering stack: JavaScript, TypeScript, React, Next.js, Angular, Node.js, PHP, MySQL, Kotlin, and Jetpack Compose.',
    keywords: 'React, Next.js, Angular, TypeScript, Node.js, PHP, MySQL, Kotlin, Jetpack Compose, Tailwind CSS, Vercel',
    category: 'Skills & Technologies',
  },
  work: {
    id: 'work',
    title: 'Selected Projects — WaveBits Music, MOME Movies, Getiy & More | TP x STUDIO',
    description:
      'Explore flagship apps and web platforms built by Tayan Patra: WaveBits Music, MOME Movies, Getiy, SiaBrawl, PixelCraft Art, ZIGO SERIES, Penzy, and Anonyx.',
    keywords: 'WaveBits Music, MOME Movies, Getiy, SiaBrawl, PixelCraft Art, ZIGO SERIES, Penzy, Anonyx, Pinzo Go',
    category: 'Selected Work',
  },
  experience: {
    id: 'experience',
    title: 'Experience & Process — 3+ Years Shipping Web & Android Apps | Tayan Patra',
    description:
      '3+ years of end-to-end engineering across TP x STUDIO, open-source Android development in Kotlin & Jetpack Compose, and independent full-stack delivery.',
    keywords: 'Full-stack developer experience, Android open-source developer, TP x STUDIO process',
    category: 'Experience',
  },
  contact: {
    id: 'contact',
    title: 'Contact Tayan Patra — Hire Full-Stack Web & Android Developer | TP x STUDIO',
    description:
      'Start your next web or Android project with Tayan Patra (TP x STUDIO). Reach out via email, WhatsApp, GitHub, or Discord.',
    keywords: 'Hire Tayan Patra, contact TP x STUDIO, freelance web developer, freelance Android developer',
    category: 'Contact',
  },
};

function setMetaTag(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let element = document.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrVal);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonicalUrl(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function updateActiveSectionSeo(sectionId: string): void {
  // Keep title, description, canonical, and OG/Twitter URLs consistent with the
  // initial served HTML during passive scroll (per Google's Dec 2025 JS SEO
  // canonical/metadata parity guidance). Hash fragments are ignored for indexing.
  const canonicalUrl = `${CANONICAL_BASE_URL}/`;
  const home = STUDIO_SECTION_SEO.home;
  void sectionId;

  if (document.title !== home.title) {
    document.title = home.title;
  }

  setMetaTag('meta[name="title"]', 'name', 'title', home.title);
  setMetaTag('meta[name="description"]', 'name', 'description', home.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', home.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', home.description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', home.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', home.description);
  setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
  setCanonicalUrl(canonicalUrl);
}
