export const TECH_DISPLAY_STYLES = [
  { id: 'cards3d', label: '3D Cards' },
  { id: 'pills', label: 'Glass Pills' },
  { id: 'marquee', label: 'Marquee Row' },
  { id: 'brutalist', label: 'Brutalist Blocks' },
  { id: 'minimal', label: 'Minimal Mono' },
  { id: 'terminal', label: 'Terminal Tags' }
];

export const TECH_COLOR_MODES = [
  { id: 'brand', label: 'Brand Colors' },
  { id: 'accent', label: 'Template Accent' },
  { id: 'mono', label: 'Monochrome' }
];

export const TECH_STACK_CATALOG = [
  // Web Core
  { id: 'html5', name: 'HTML5', category: 'Web Core', color: '#E34F26', iconClass: 'fab fa-html5', level: 'Semantic' },
  { id: 'css3', name: 'CSS3', category: 'Web Core', color: '#1572B6', iconClass: 'fab fa-css3-alt', level: 'Modern Grid/3D' },
  { id: 'javascript', name: 'JavaScript', category: 'Web Core', color: '#F7DF1E', iconClass: 'fab fa-js-square', level: 'ES2025' },
  { id: 'typescript', name: 'TypeScript', category: 'Web Core', color: '#3178C6', iconClass: 'fas fa-code', level: 'Strict Types' },
  { id: 'php', name: 'PHP 8', category: 'Web Core', color: '#777BB4', iconClass: 'fab fa-php', level: 'Server Side' },
  { id: 'sass', name: 'Sass / SCSS', category: 'Web Core', color: '#CC6699', iconClass: 'fab fa-sass', level: 'Preprocess' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Web Core', color: '#38BDF8', iconClass: 'fas fa-wind', level: 'Utility CSS' },
  { id: 'bootstrap', name: 'Bootstrap', category: 'Web Core', color: '#7952B3', iconClass: 'fab fa-bootstrap', level: 'UI Kit' },

  // Frameworks
  { id: 'react', name: 'React', category: 'Frameworks', color: '#61DAFB', iconClass: 'fab fa-react', level: 'SPA / SSR' },
  { id: 'nextjs', name: 'Next.js', category: 'Frameworks', color: '#FFFFFF', iconClass: 'fas fa-layer-group', level: 'Full-Stack' },
  { id: 'vuejs', name: 'Vue.js', category: 'Frameworks', color: '#4FC08D', iconClass: 'fab fa-vuejs', level: 'Reactive UI' },
  { id: 'svelte', name: 'Svelte', category: 'Frameworks', color: '#FF3E00', iconClass: 'fas fa-fire', level: 'Compiled UI' },
  { id: 'angular', name: 'Angular', category: 'Frameworks', color: '#DD0031', iconClass: 'fab fa-angular', level: 'Enterprise' },
  { id: 'laravel', name: 'Laravel', category: 'Frameworks', color: '#FF2D20', iconClass: 'fab fa-laravel', level: 'PHP Framework' },
  { id: 'astro', name: 'Astro', category: 'Frameworks', color: '#FF5D01', iconClass: 'fas fa-rocket', level: 'Islands' },
  { id: 'vite', name: 'Vite', category: 'Frameworks', color: '#646CFF', iconClass: 'fas fa-bolt', level: 'Bundler' },

  // Backend & Data
  { id: 'nodejs', name: 'Node.js', category: 'Backend & Data', color: '#339933', iconClass: 'fab fa-node-js', level: 'Runtime' },
  { id: 'express', name: 'Express.js', category: 'Backend & Data', color: '#94A3B8', iconClass: 'fas fa-server', level: 'REST APIs' },
  { id: 'python', name: 'Python', category: 'Backend & Data', color: '#3776AB', iconClass: 'fab fa-python', level: 'AI & APIs' },
  { id: 'django', name: 'Django', category: 'Backend & Data', color: '#44B78B', iconClass: 'fas fa-cubes', level: 'Batteries Inc.' },
  { id: 'go', name: 'Go (Golang)', category: 'Backend & Data', color: '#00ADD8', iconClass: 'fas fa-gauge-high', level: 'Concurrency' },
  { id: 'java', name: 'Java', category: 'Backend & Data', color: '#ED8B00', iconClass: 'fab fa-java', level: 'JVM Systems' },
  { id: 'dotnet', name: 'C# / .NET', category: 'Backend & Data', color: '#512BD4', iconClass: 'fas fa-cube', level: 'Backend' },
  { id: 'mysql', name: 'MySQL', category: 'Backend & Data', color: '#4479A1', iconClass: 'fas fa-database', level: 'SQL DB' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Backend & Data', color: '#4169E1', iconClass: 'fas fa-database', level: 'Relational' },
  { id: 'mongodb', name: 'MongoDB', category: 'Backend & Data', color: '#47A248', iconClass: 'fas fa-leaf', level: 'NoSQL' },
  { id: 'firebase', name: 'Firebase', category: 'Backend & Data', color: '#FFCA28', iconClass: 'fas fa-fire-flame-curved', level: 'Realtime BaaS' },
  { id: 'supabase', name: 'Supabase', category: 'Backend & Data', color: '#3ECF8E', iconClass: 'fas fa-bolt-lightning', level: 'Postgres Auth' },

  // 3D & Motion
  { id: 'threejs', name: 'Three.js', category: '3D & Motion', color: '#A855F7', iconClass: 'fas fa-cubes', level: '3D WebGL' },
  { id: 'webgl', name: 'WebGL / Shaders', category: '3D & Motion', color: '#EC4899', iconClass: 'fas fa-vr-cardboard', level: 'GPU GLSL' },
  { id: 'gsap', name: 'GSAP Motion', category: '3D & Motion', color: '#88CE02', iconClass: 'fas fa-wand-magic-sparkles', level: 'Timelines' },
  { id: 'blender', name: 'Blender 3D', category: '3D & Motion', color: '#F5792A', iconClass: 'fas fa-bezier-curve', level: '3D Modeling' },
  { id: 'framer-motion', name: 'Framer Motion', category: '3D & Motion', color: '#0055FF', iconClass: 'fas fa-wave-square', level: 'Physics' },
  { id: 'spline', name: 'Spline 3D', category: '3D & Motion', color: '#FF6B6B', iconClass: 'fas fa-shapes', level: 'Interactive 3D' },

  // Design & DevOps
  { id: 'figma', name: 'Figma', category: 'Design & DevOps', color: '#F24E1E', iconClass: 'fab fa-figma', level: 'UI Systems' },
  { id: 'git', name: 'Git / GitHub', category: 'Design & DevOps', color: '#F05032', iconClass: 'fab fa-git-alt', level: 'Version Ctrl' },
  { id: 'docker', name: 'Docker', category: 'Design & DevOps', color: '#2496ED', iconClass: 'fab fa-docker', level: 'Containers' },
  { id: 'wordpress', name: 'WordPress', category: 'Design & DevOps', color: '#21759B', iconClass: 'fab fa-wordpress', level: 'CMS / PHP' }
];

export const DEFAULT_TECH_STACK_ITEMS = [
  TECH_STACK_CATALOG.find((t) => t.id === 'html5'),
  TECH_STACK_CATALOG.find((t) => t.id === 'css3'),
  TECH_STACK_CATALOG.find((t) => t.id === 'javascript'),
  TECH_STACK_CATALOG.find((t) => t.id === 'php'),
  TECH_STACK_CATALOG.find((t) => t.id === 'react'),
  TECH_STACK_CATALOG.find((t) => t.id === 'nodejs'),
  TECH_STACK_CATALOG.find((t) => t.id === 'threejs'),
  TECH_STACK_CATALOG.find((t) => t.id === 'figma')
].filter(Boolean);
