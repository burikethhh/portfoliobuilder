function svgToDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

export const DEFAULT_PORTRAIT_SVG = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#171923"/>
      <stop offset="55%" stop-color="#22263a"/>
      <stop offset="100%" stop-color="#11131b"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="32%" r="55%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.38"/>
      <stop offset="55%" stop-color="#06b6d4" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fig" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.72"/>
    </linearGradient>
  </defs>
  <rect width="600" height="750" fill="url(#bg)"/>
  <rect width="600" height="750" fill="url(#glow)"/>
  <circle cx="300" cy="255" r="96" fill="url(#fig)"/>
  <path d="M125 695 C125 495, 200 415, 300 415 C400 415, 475 495, 475 695 Z" fill="url(#fig)"/>
  <rect x="34" y="34" width="532" height="682" rx="22" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
  <text x="58" y="684" fill="rgba(255,255,255,0.58)" font-family="Inter,Arial,sans-serif" font-size="18" font-weight="600" letter-spacing="3">STUDIO PORTRAIT · CLICK TO UPLOAD</text>
</svg>
`);

export const DEFAULT_ABOUT_PHOTO_SVG = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="abg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <radialGradient id="sun" cx="72%" cy="28%" r="48%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="600" fill="url(#abg)"/>
  <rect width="800" height="600" fill="url(#sun)"/>
  <rect x="85" y="90" width="630" height="390" rx="18" fill="#0f172a" stroke="rgba(255,255,255,0.12)"/>
  <rect x="125" y="135" width="260" height="18" rx="9" fill="#38bdf8" opacity="0.85"/>
  <rect x="125" y="172" width="420" height="12" rx="6" fill="#94a3b8" opacity="0.45"/>
  <rect x="125" y="198" width="350" height="12" rx="6" fill="#94a3b8" opacity="0.35"/>
  <rect x="125" y="250" width="260" height="180" rx="14" fill="#1e293b" stroke="rgba(139,92,246,0.4)"/>
  <rect x="415" y="250" width="260" height="180" rx="14" fill="#1e293b" stroke="rgba(6,182,212,0.4)"/>
  <circle cx="255" cy="340" r="46" fill="#8b5cf6" opacity="0.45"/>
  <path d="M455 385 L515 320 L570 365 L635 295" fill="none" stroke="#10b981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="85" y="535" fill="rgba(255,255,255,0.55)" font-family="Inter,Arial,sans-serif" font-size="16" font-weight="600" letter-spacing="2.5">WORKSPACE VISUAL · REPLACE WITH YOUR PHOTO</text>
</svg>
`);

export const CASE_STUDY_COVERS = [
  svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600">
    <defs>
      <linearGradient id="c1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0b1021"/>
        <stop offset="100%" stop-color="#191d3a"/>
      </linearGradient>
    </defs>
    <rect width="960" height="600" fill="url(#c1)"/>
    <circle cx="780" cy="110" r="220" fill="#6366f1" opacity="0.22"/>
    <circle cx="190" cy="520" r="190" fill="#06b6d4" opacity="0.18"/>
    <rect x="76" y="64" width="808" height="472" rx="22" fill="#11162b" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
    <rect x="76" y="64" width="808" height="46" rx="22" fill="#181f3a"/>
    <circle cx="114" cy="87" r="7" fill="#ef4444"/><circle cx="138" cy="87" r="7" fill="#f59e0b"/><circle cx="162" cy="87" r="7" fill="#10b981"/>
    <rect x="116" y="142" width="210" height="14" rx="7" fill="#818cf8"/>
    <rect x="116" y="170" width="320" height="22" rx="6" fill="#f8fafc" opacity="0.9"/>
    <rect x="116" y="224" width="220" height="120" rx="14" fill="#1b2342" stroke="rgba(129,140,248,0.35)"/>
    <rect x="364" y="224" width="220" height="120" rx="14" fill="#1b2342" stroke="rgba(34,211,238,0.35)"/>
    <rect x="612" y="224" width="232" height="120" rx="14" fill="#1b2342" stroke="rgba(16,185,129,0.35)"/>
    <rect x="116" y="370" width="728" height="132" rx="14" fill="#0d1224" stroke="rgba(255,255,255,0.08)"/>
    <path d="M150 470 C240 430, 310 455, 410 410 C510 365, 620 435, 810 385" fill="none" stroke="#22d3ee" stroke-width="5" stroke-linecap="round"/>
  </svg>`),
  svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600">
    <defs>
      <linearGradient id="c2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1c1917"/>
        <stop offset="100%" stop-color="#292218"/>
      </linearGradient>
    </defs>
    <rect width="960" height="600" fill="url(#c2)"/>
    <circle cx="720" cy="180" r="240" fill="#d4af37" opacity="0.16"/>
    <rect x="90" y="74" width="780" height="452" rx="18" fill="#f7f3eb"/>
    <rect x="130" y="114" width="320" height="372" rx="12" fill="#e7dfd0"/>
    <circle cx="290" cy="285" r="95" fill="#d4af37" opacity="0.5"/>
    <rect x="490" y="132" width="160" height="12" rx="6" fill="#b45309"/>
    <rect x="490" y="166" width="320" height="30" rx="6" fill="#181715"/>
    <rect x="490" y="212" width="280" height="24" rx="6" fill="#181715" opacity="0.78"/>
    <rect x="490" y="268" width="300" height="12" rx="6" fill="#78716c" opacity="0.55"/>
    <rect x="490" y="294" width="260" height="12" rx="6" fill="#78716c" opacity="0.45"/>
    <rect x="490" y="376" width="150" height="44" rx="22" fill="#181715"/>
  </svg>`),
  svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600">
    <defs>
      <linearGradient id="c3" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#05131f"/>
        <stop offset="100%" stop-color="#0b2438"/>
      </linearGradient>
    </defs>
    <rect width="960" height="600" fill="url(#c3)"/>
    <circle cx="300" cy="300" r="260" fill="#0ea5e9" opacity="0.18"/>
    <circle cx="690" cy="240" r="200" fill="#10b981" opacity="0.16"/>
    <rect x="195" y="74" width="240" height="452" rx="34" fill="#0f172a" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>
    <rect x="215" y="116" width="200" height="110" rx="18" fill="#0ea5e9" opacity="0.88"/>
    <rect x="215" y="246" width="200" height="66" rx="14" fill="#1e293b"/>
    <rect x="215" y="328" width="200" height="66" rx="14" fill="#1e293b"/>
    <rect x="520" y="110" width="270" height="18" rx="9" fill="#10b981"/>
    <rect x="520" y="150" width="330" height="32" rx="8" fill="#f8fafc"/>
    <rect x="520" y="210" width="290" height="14" rx="7" fill="#94a3b8" opacity="0.7"/>
    <rect x="520" y="238" width="250" height="14" rx="7" fill="#94a3b8" opacity="0.5"/>
    <rect x="520" y="300" width="310" height="160" rx="18" fill="#111c2e" stroke="rgba(16,185,129,0.4)"/>
    <rect x="550" y="335" width="90" height="90" rx="16" fill="#10b981" opacity="0.75"/>
    <rect x="665" y="345" width="130" height="16" rx="8" fill="#e2e8f0"/>
    <rect x="665" y="378" width="95" height="12" rx="6" fill="#38bdf8"/>
  </svg>`),
  svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600">
    <rect width="960" height="600" fill="#120d1d"/>
    <circle cx="220" cy="140" r="220" fill="#ec4899" opacity="0.22"/>
    <circle cx="760" cy="460" r="240" fill="#8b5cf6" opacity="0.24"/>
    <rect x="96" y="88" width="360" height="200" rx="20" fill="#1d1530" stroke="rgba(236,72,153,0.45)" stroke-width="2"/>
    <rect x="488" y="88" width="376" height="200" rx="20" fill="#1d1530" stroke="rgba(139,92,246,0.45)" stroke-width="2"/>
    <rect x="96" y="316" width="500" height="196" rx="20" fill="#1d1530" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
    <rect x="628" y="316" width="236" height="196" rx="20" fill="#a855f7" opacity="0.88"/>
    <rect x="132" y="128" width="140" height="16" rx="8" fill="#f472b6"/>
    <rect x="132" y="164" width="250" height="24" rx="6" fill="#ffffff"/>
    <rect x="524" y="136" width="120" height="104" rx="16" fill="#06b6d4" opacity="0.75"/>
    <rect x="668" y="146" width="150" height="16" rx="8" fill="#e2e8f0"/>
    <rect x="668" y="180" width="110" height="14" rx="7" fill="#a78bfa"/>
  </svg>`)
];
