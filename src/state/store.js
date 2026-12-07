import {
  DEFAULT_PORTRAIT_SVG,
  DEFAULT_ABOUT_PHOTO_SVG,
  CASE_STUDY_COVERS
} from '../shared/defaultMedia.js';
import { DEFAULT_TECH_STACK_ITEMS } from '../shared/techStacks.js';
import { apiUrl } from '../utils/apiBase.js';

const STORAGE_KEY = 'kpb_studio_v5';
const LEGACY_KEYS = ['kpb_studio_v4', 'kpb_studio_v3'];

export const BRAND_KITS = [
  {
    id: 'alara-indigo',
    name: 'Alara Indigo',
    primaryColor: '#818cf8',
    secondaryColor: '#22d3ee',
    bgColor: '#0c0e14',
    textColor: '#f3f4f8',
    navBg: '#141824',
    navText: '#f3f4f8'
  },
  {
    id: 'egnis-champagne',
    name: 'Egnis Gold',
    primaryColor: '#e5cca0',
    secondaryColor: '#b89860',
    bgColor: '#08080a',
    textColor: '#f5f2eb',
    navBg: '#08080a',
    navText: '#f5f2eb'
  },
  {
    id: 'swiss-paper',
    name: 'Swiss Paper',
    primaryColor: '#c2410c',
    secondaryColor: '#181715',
    bgColor: '#f6f3ec',
    textColor: '#181715',
    navBg: '#f6f3ec',
    navText: '#181715'
  },
  {
    id: 'mariq-lime',
    name: 'Mariq Lime',
    primaryColor: '#6366f1',
    secondaryColor: '#bef264',
    bgColor: '#0d0c14',
    textColor: '#fffffe',
    navBg: '#0d0c14',
    navText: '#fffffe'
  },
  {
    id: 'nordic-sky',
    name: 'Nordic Sky',
    primaryColor: '#2563eb',
    secondaryColor: '#0ea5e9',
    bgColor: '#f3f6fb',
    textColor: '#0f172a',
    navBg: '#ffffff',
    navText: '#0f172a'
  },
  {
    id: 'tokyo-red',
    name: 'Tokyo Red',
    primaryColor: '#ff3b30',
    secondaryColor: '#ffffff',
    bgColor: '#070707',
    textColor: '#f3f3f4',
    navBg: '#070707',
    navText: '#f3f3f4'
  },
  {
    id: 'warm-sand',
    name: 'Warm Atelier',
    primaryColor: '#b45309',
    secondaryColor: '#0f766e',
    bgColor: '#f5efe6',
    textColor: '#1f1916',
    navBg: '#f5efe6',
    navText: '#1f1916'
  },
  {
    id: 'brutal-yellow',
    name: 'Brutal Pop',
    primaryColor: '#facc15',
    secondaryColor: '#fb7185',
    bgColor: '#f8f7f2',
    textColor: '#111111',
    navBg: '#facc15',
    navText: '#111111'
  }
];

export const FONT_OPTIONS = [
  { label: 'Plus Jakarta Sans', value: "'Plus Jakarta Sans', sans-serif" },
  { label: 'Inter (Modern Sans)', value: "'Inter', sans-serif" },
  { label: 'Space Grotesk (Geometric)', value: "'Space Grotesk', sans-serif" },
  { label: 'Bricolage Grotesque (Creative)', value: "'Bricolage Grotesque', sans-serif" },
  { label: 'Syne (Bold Display)', value: "'Syne', sans-serif" },
  { label: 'Oswald (Condensed Brutalist)', value: "'Oswald', sans-serif" },
  { label: 'Archivo Black (Heavy Poster)', value: "'Archivo Black', sans-serif" },
  { label: 'Cormorant Garamond (Luxury Serif)', value: "'Cormorant Garamond', serif" },
  { label: 'Instrument Serif (Editorial)', value: "'Instrument Serif', serif" },
  { label: 'Fraunces (Optical Serif)', value: "'Fraunces', serif" },
  { label: 'Newsreader (Editorial)', value: "'Newsreader', serif" },
  { label: 'Playfair Display (Classic)', value: "'Playfair Display', serif" },
  { label: 'DM Sans (Clean)', value: "'DM Sans', sans-serif" },
  { label: 'JetBrains Mono (Code)', value: "'JetBrains Mono', monospace" },
  { label: 'IBM Plex Mono (Technical)', value: "'IBM Plex Mono', monospace" },
  { label: 'Space Mono (Brutalist)', value: "'Space Mono', monospace" },
  { label: 'Silkscreen (Pixel Retro)', value: "'Silkscreen', monospace" }
];

export const SECTION_LABELS = {
  hero: 'Hero & Portrait',
  techstack: 'Tech Stack & Tools',
  projects: 'Projects & Case Studies',
  about: 'About, Photo & Stats',
  services: 'Services & Packages',
  skills: 'Skills & Proficiency',
  experience: 'Work Experience',
  education: 'Education',
  testimonials: 'Client Testimonials',
  contact: 'Contact & Socials'
};

export function createDefaultState() {
  return {
    serverId: null,
    buildMode: 'template',
    projectTitle: 'My Studio Portfolio',
    templateId: 'alara-sidebar',
    templateFolder: 'templates',
    brand: {
      brandMark: 'Alex Rivera',
      availabilityText: 'Available for Q2 projects',
      availabilityEnabled: true
    },
    hero: {
      eyebrow: 'Full-Stack Product Engineer',
      headline: 'Engineering calm, high-conversion software for ambitious teams.',
      subheadline:
        'I partner with founders to design, architect, and launch fast web products, payment pipelines, and scalable design systems.',
      primaryCtaLabel: 'Explore Case Studies',
      primaryCtaHref: '#projects',
      secondaryCtaLabel: 'Book Intro Call',
      secondaryCtaHref: '#contact',
      resumeUrl: '',
      photoCaption: '35mm Portrait · Manila',
      marqueeItems: 'Art Direction, Product Systems, Editorial Web, Full-Stack Craft'
    },
    photo: {
      profilePic: DEFAULT_PORTRAIT_SVG,
      aboutPic: DEFAULT_ABOUT_PHOTO_SVG,
      shape: 'auto',
      posX: 50,
      posY: 20,
      zoom: 1,
      filter: 'none'
    },
    about: {
      heading: 'Craft meets pragmatic architecture.',
      story:
        'Over the past seven years I have helped seed-to-Series B teams ship polished web products from zero to scale.',
      extendedBio:
        'Every project blends clear user research, resilient TypeScript systems, and obsessive visual polish.',
      stats: [
        { value: '7+', label: 'Years Experience' },
        { value: '42', label: 'Shipped Products' },
        { value: '99%', label: 'Client Satisfaction' }
      ]
    },
    services: [
      {
        title: 'Product UI/UX & Prototyping',
        priceTag: 'From ₱25k',
        description:
          'End-to-end interface architecture, interactive prototypes, and high-converting design systems.'
      },
      {
        title: 'Full-Stack Web Engineering',
        priceTag: 'From ₱40k',
        description:
          'Fast, scalable React, Vite, and Node.js applications with payment & API integrations.'
      },
      {
        title: 'Design System & Speed Audits',
        priceTag: 'Retainer',
        description:
          'Core Web Vitals tuning, accessibility compliance, and component library refactoring.'
      }
    ],
    skills: [
      { name: 'TypeScript & React', category: 'Frontend', level: 95 },
      { name: 'UI Systems & Figma', category: 'Design', level: 92 },
      { name: 'Node.js & Payments', category: 'Backend', level: 89 },
      { name: 'Motion & Web Perf', category: 'Craft', level: 90 }
    ],
    projects: [
      {
        title: 'Apex Telemetry Engine',
        client: 'Northstar Cloud',
        year: '2026',
        category: 'SaaS Product',
        description:
          'Real-time analytics workspace processing 40k events/sec with zero-latency filtering.',
        outcome: 'Reduced diagnostic latency by 64% across 18 enterprise teams.',
        technologies: ['TypeScript', 'React', 'WebSockets'],
        image: CASE_STUDY_COVERS[0],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com'
      },
      {
        title: 'Maison Editorial Store',
        client: 'Atelier Aurelia',
        year: '2025',
        category: 'Commerce',
        description:
          'High-fashion editorial storefront blending print-grade typography with 1-click checkout.',
        outcome: 'Lifted mobile checkout conversion by 38% in Q1.',
        technologies: ['Next.js', 'PayMongo', 'Motion'],
        image: CASE_STUDY_COVERS[1],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com'
      },
      {
        title: 'PulsePay Mobile Wallet',
        client: 'Veloce Fintech',
        year: '2025',
        category: 'Fintech App',
        description:
          'Biometric mobile payments app connecting GCash, Maya, and instant QR settlements.',
        outcome: 'Scaled cleanly to 120k active monthly merchants.',
        technologies: ['React Native', 'Node.js', 'Crypto'],
        image: CASE_STUDY_COVERS[2],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com'
      },
      {
        title: 'Prism Token Architecture',
        client: 'Kinetix Studio',
        year: '2024',
        category: 'Design System',
        description:
          'Multi-brand Figma-to-CSS token pipeline uniting 12 digital products.',
        outcome: 'Cut UI delivery cycles in half across 4 product squads.',
        technologies: ['Design Systems', 'Vite', 'AST'],
        image: CASE_STUDY_COVERS[3],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com'
      }
    ],
    experience: [
      {
        role: 'Lead Product Engineer',
        company: 'Northstar Digital',
        period: '2022 — Present',
        description:
          'Directed flagship SaaS products, multi-gateway payment suites, and design token systems.'
      },
      {
        role: 'Senior Frontend Developer',
        company: 'Studio Vanguard',
        period: '2019 — 2022',
        description:
          'Engineered interactive editorial web applications with 99+ Lighthouse performance.'
      }
    ],
    education: [
      {
        degree: 'B.S. Computer Science',
        school: 'University of Technology',
        year: '2015 — 2019',
        description:
          'Focused on Human-Computer Interaction, distributed web systems, and software design.'
      }
    ],
    testimonials: [
      {
        quote:
          'Rare combination of editorial visual taste and razor-sharp engineering delivery.',
        author: 'Elena Vance',
        role: 'VP Product, Northstar'
      },
      {
        quote:
          'Doubled our onboarding completion within three weeks of launching the redesign.',
        author: 'Marco Reyes',
        role: 'Founder, Veloce'
      }
    ],
    contact: {
      heading: "Let's build something memorable.",
      subheading: 'Share your project timeline, goals, or role details.',
      email: 'alex@example.com',
      phone: '+63 917 555 0142',
      location: 'Manila, Philippines',
      ctaButtonText: 'Send Inquiry'
    },
    socialLinks: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      twitter: 'https://twitter.com',
      dribbble: 'https://dribbble.com',
      instagram: 'https://instagram.com',
      website: 'https://example.com'
    },
    footer: {
      copyrightName: 'Alex Rivera',
      tagline: 'Crafted with precision & clarity.'
    },
    theme: {
      useCustomColors: false,
      primaryColor: '#818cf8',
      secondaryColor: '#22d3ee',
      bgColor: '#0c0e14',
      textColor: '#f3f4f8',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      animationStyle: 'fade',
      borderRadius: 16
    },
    navigation: {
      style: 'default',
      bgColor: '#141824',
      textColor: '#f3f4f8',
      opacity: 92,
      blur: true,
      forceCustomColors: false
    },
    sectionOrder: [
      'hero',
      'techstack',
      'projects',
      'about',
      'services',
      'skills',
      'experience',
      'education',
      'testimonials',
      'contact'
    ],
    sections: {
      hero: { enabled: true },
      techstack: { enabled: true },
      projects: { enabled: true },
      about: { enabled: true },
      services: { enabled: true },
      skills: { enabled: true },
      experience: { enabled: true },
      education: { enabled: true },
      testimonials: { enabled: true },
      contact: { enabled: true }
    },
    techStack: {
      heading: 'Technologies & Stack',
      subheading: 'Core languages, frameworks, 3D engines, and production tools I ship with.',
      displayStyle: 'cards3d',
      colorMode: 'brand',
      showInHero: true,
      items: structuredClone(DEFAULT_TECH_STACK_ITEMS)
    },
    builder: {
      enabledOverrides: false,
      heroLayout: 'default',
      bgPattern: 'default',
      bgImage: '',
      bgOverlayOpacity: 72,
      headingFont: '',
      bodyFont: '',
      fontScale: 100,
      containerWidth: 1180,
      sectionSpacing: 76,
      cardStyle: 'default',
      projectColumns: 'auto',
      buttonShape: 'default',
      hoverEffect: 'lift',
      tilt3dStrength: 10,
      customCss: ''
    },
    sectionStyles: {},
    lockedSections: {},
    customSections: []
  };
}

function deepMergeState(saved) {
  const base = createDefaultState();
  if (!saved || typeof saved !== 'object') return base;

  // Migrate v3 personalInfo if present
  const legacyInfo = saved.personalInfo || {};
  const mergedOrder =
    Array.isArray(saved.sectionOrder) && saved.sectionOrder.length
      ? [...saved.sectionOrder]
      : [...base.sectionOrder];
  if (!mergedOrder.includes('techstack')) {
    const heroIdx = mergedOrder.indexOf('hero');
    mergedOrder.splice(heroIdx >= 0 ? heroIdx + 1 : 0, 0, 'techstack');
  }

  return {
    ...base,
    ...saved,
    buildMode: saved.buildMode === 'scratch' || saved.templateId === 'scratch-canvas' ? 'scratch' : 'template',
    brand: {
      ...base.brand,
      ...(legacyInfo.fullName ? { brandMark: legacyInfo.fullName } : {}),
      ...(saved.brand || {})
    },
    hero: {
      ...base.hero,
      ...(legacyInfo.jobTitle ? { eyebrow: legacyInfo.jobTitle } : {}),
      ...(legacyInfo.bio ? { subheadline: legacyInfo.bio } : {}),
      ...(saved.hero || {})
    },
    photo: {
      ...base.photo,
      ...(legacyInfo.profilePic ? { profilePic: legacyInfo.profilePic } : {}),
      ...(saved.photo || {})
    },
    about: {
      ...base.about,
      ...(saved.about || {}),
      stats: Array.isArray(saved.about?.stats) ? saved.about.stats : base.about.stats
    },
    contact: {
      ...base.contact,
      ...(legacyInfo.email ? { email: legacyInfo.email } : {}),
      ...(legacyInfo.phone ? { phone: legacyInfo.phone } : {}),
      ...(legacyInfo.location ? { location: legacyInfo.location } : {}),
      ...(saved.contact || {})
    },
    socialLinks: { ...base.socialLinks, ...(saved.socialLinks || {}) },
    footer: { ...base.footer, ...(saved.footer || {}) },
    theme: { ...base.theme, ...(saved.theme || {}) },
    navigation: { ...base.navigation, ...(saved.navigation || {}) },
    sections: { ...base.sections, ...(saved.sections || {}) },
    sectionOrder: mergedOrder,
    techStack: {
      ...base.techStack,
      ...(saved.techStack || {}),
      items: Array.isArray(saved.techStack?.items) ? saved.techStack.items : base.techStack.items
    },
    builder: { ...base.builder, ...(saved.builder || {}) },
    sectionStyles: { ...(saved.sectionStyles || {}) },
    lockedSections: { ...(saved.lockedSections || {}) },
    services: Array.isArray(saved.services) ? saved.services : base.services,
    skills: Array.isArray(saved.skills) ? saved.skills : base.skills,
    projects: Array.isArray(saved.projects) ? saved.projects : base.projects,
    experience: Array.isArray(saved.experience) ? saved.experience : base.experience,
    education: Array.isArray(saved.education) ? saved.education : base.education,
    testimonials: Array.isArray(saved.testimonials) ? saved.testimonials : base.testimonials,
    customSections: Array.isArray(saved.customSections) ? saved.customSections : []
  };
}

export class StudioStore {
  constructor() {
    this.state = this.loadInitialState();
    this.history = [structuredClone(this.state)];
    this.historyIndex = 0;
    this.listeners = new Set();
    this.saveTimer = null;
    this.suppressBeforeUnload = false;
  }

  loadInitialState() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        for (const k of LEGACY_KEYS) {
          raw = localStorage.getItem(k);
          if (raw) break;
        }
      }
      if (raw) {
        return deepMergeState(JSON.parse(raw));
      }
    } catch {
      // Ignore corrupt storage
    }
    return createDefaultState();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify(meta = {}) {
    for (const listener of this.listeners) {
      listener(this.state, meta);
    }
  }

  update(mutator, { recordHistory = true, reason = 'edit' } = {}) {
    const next = structuredClone(this.state);
    mutator(next);
    this.state = next;

    if (recordHistory) {
      this.history = this.history.slice(0, this.historyIndex + 1);
      this.history.push(structuredClone(this.state));
      if (this.history.length > 50) {
        this.history.shift();
      }
      this.historyIndex = this.history.length - 1;
    }

    this.scheduleAutosave();
    this.notify({ reason });
  }

  setByPath(pathStr, value, opts = {}) {
    const parts = String(pathStr || '').split('.').filter(Boolean);
    if (!parts.length) return;
    this.update((draft) => {
      let cur = draft;
      for (let i = 0; i < parts.length - 1; i++) {
        const key = parts[i];
        if (cur[key] == null) cur[key] = {};
        cur = cur[key];
      }
      cur[parts[parts.length - 1]] = value;
    }, opts);
  }

  canUndo() {
    return this.historyIndex > 0;
  }

  canRedo() {
    return this.historyIndex < this.history.length - 1;
  }

  undo() {
    if (!this.canUndo()) return false;
    this.historyIndex--;
    this.state = structuredClone(this.history[this.historyIndex]);
    this.scheduleAutosave();
    this.notify({ reason: 'history' });
    return true;
  }

  redo() {
    if (!this.canRedo()) return false;
    this.historyIndex++;
    this.state = structuredClone(this.history[this.historyIndex]);
    this.scheduleAutosave();
    this.notify({ reason: 'history' });
    return true;
  }

  scheduleAutosave() {
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.saveLocalNow(), 350);
  }

  saveLocalNow() {
    if (this.suppressBeforeUnload) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore quota exceeded
    }
  }

  async saveToServer() {
    this.saveLocalNow();
    const response = await fetch(apiUrl('/api/portfolios'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: this.state.serverId,
        portfolioData: this.state
      })
    });
    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Cloud save failed');
    }
    this.state.serverId = data.id;
    this.saveLocalNow();
    return data;
  }

  replaceFromImport(importedJson) {
    const merged = deepMergeState(importedJson);
    this.state = merged;
    this.history = [structuredClone(merged)];
    this.historyIndex = 0;
    this.saveLocalNow();
    this.notify({ reason: 'import' });
  }

  resetWorkspace() {
    this.suppressBeforeUnload = true;
    clearTimeout(this.saveTimer);
    localStorage.removeItem(STORAGE_KEY);
    for (const k of LEGACY_KEYS) {
      localStorage.removeItem(k);
    }
    this.state = createDefaultState();
    this.history = [structuredClone(this.state)];
    this.historyIndex = 0;
    this.suppressBeforeUnload = false;
    this.notify({ reason: 'reset' });
  }
}
