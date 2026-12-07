import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_3D = [
  {
    id: 'prism-3d-cube',
    file: 'prism-3d-cube.html',
    name: 'Prism 3D Cube',
    description: 'Interactive 3D rotating cube showcase paired with mouse-tilt portrait framing.',
    categories: ['3d', 'dark', 'designer', 'portrait'],
    navStyle: 'fixed-transparent',
    layoutType: '3d-stage',
    palette: ['#070812', '#8b5cf6', '#22d3ee', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Prism 3D Cube',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Syne:wght@700;800&display=swap',
        arch: '3d-stage',
        theme: {
          bg: '#070812',
          surface: '#111326',
          primary: '#8b5cf6',
          secondary: '#22d3ee',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(139,92,246,0.28)',
          headingFont: "'Syne', sans-serif"
        },
        heroExtraHtml: `
          <div style="position:absolute;top:-22px;right:-16px;width:64px;height:64px;perspective:420px;z-index:10;pointer-events:none;">
            <div style="width:100%;height:100%;position:relative;transform-style:preserve-3d;animation:kpbSpin3d 9s linear infinite;">
              <div style="position:absolute;inset:0;border:2px solid #22d3ee;background:rgba(139,92,246,0.28);transform:translateZ(32px);"></div>
              <div style="position:absolute;inset:0;border:2px solid #8b5cf6;background:rgba(34,211,238,0.22);transform:rotateY(90deg) translateZ(32px);"></div>
              <div style="position:absolute;inset:0;border:2px solid #22d3ee;background:rgba(139,92,246,0.22);transform:rotateX(90deg) translateZ(32px);"></div>
              <div style="position:absolute;inset:0;border:2px solid #8b5cf6;background:rgba(34,211,238,0.22);transform:rotateY(180deg) translateZ(32px);"></div>
            </div>
          </div>
        `,
        extraCss: `
          body { background-image: radial-gradient(circle at 20% 20%, rgba(139,92,246,0.24), transparent 42%), radial-gradient(circle at 80% 10%, rgba(34,211,238,0.18), transparent 40%); }
          .kpb-project-card:hover { box-shadow: 0 24px 54px rgba(139,92,246,0.32); }
        `
      })
  },
  {
    id: 'voxel-studio-3d',
    file: 'voxel-studio-3d.html',
    name: 'Voxel Studio 3D',
    description: 'Deep isometric 3D card depth with live animated voxel particle field canvas.',
    categories: ['3d', 'dark', 'developer'],
    navStyle: 'fixed-transparent',
    layoutType: '3d-stage',
    palette: ['#090d16', '#34d399', '#38bdf8', '#f1f5f9'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Voxel Studio 3D',
        fontsHref: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Space+Grotesk:wght@600;700&display=swap',
        arch: '3d-stage',
        canvasId: 'voxelFxCanvas',
        theme: {
          bg: '#090d16',
          surface: '#111827',
          primary: '#34d399',
          secondary: '#38bdf8',
          text: '#f1f5f9',
          muted: '#9ca3af',
          line: 'rgba(52,211,153,0.24)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#052e16'
        },
        extraCss: `
          .stage-3d-frame { box-shadow: -14px 18px 0 rgba(52,211,153,0.16), 0 28px 60px rgba(0,0,0,0.55); }
        `,
        extraCanvasScript: `
          (function(){
            var c = document.getElementById('voxelFxCanvas');
            if (!c) return;
            var ctx = c.getContext('2d');
            function rsz(){ c.width = innerWidth; c.height = innerHeight; }
            rsz(); addEventListener('resize', rsz);
            var cubes = Array.from({length: 26}, function(){
              return { x: Math.random()*c.width, y: Math.random()*c.height, s: 10+Math.random()*18, vy: 0.25+Math.random()*0.45 };
            });
            (function loop(){
              ctx.clearRect(0,0,c.width,c.height);
              ctx.strokeStyle = 'rgba(52,211,153,0.22)';
              cubes.forEach(function(b){
                b.y -= b.vy; if (b.y < -40) { b.y = c.height + 30; b.x = Math.random()*c.width; }
                ctx.strokeRect(b.x, b.y, b.s, b.s);
                ctx.strokeRect(b.x + 6, b.y - 6, b.s, b.s);
              });
              requestAnimationFrame(loop);
            })();
          })();
        `
      })
  },
  {
    id: 'orbit-spatial-3d',
    file: 'orbit-spatial-3d.html',
    name: 'Orbit Spatial 3D',
    description: 'Spatial computing floating rings, vision-glass tiles, and depth tilt hover.',
    categories: ['3d', 'dark', 'designer', 'portrait'],
    navStyle: 'centered',
    layoutType: '3d-stage',
    palette: ['#0d0f17', '#60a5fa', '#c084fc', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Orbit Spatial 3D',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap',
        arch: 'bento-grid',
        theme: {
          bg: '#0d0f17',
          surface: 'rgba(24,29,46,0.72)',
          primary: '#60a5fa',
          secondary: '#c084fc',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(255,255,255,0.16)',
          radius: 24,
          headingFont: "'Plus Jakarta Sans', sans-serif",
          btnText: '#081020'
        },
        heroExtraHtml: `
          <div style="display:inline-flex;align-items:center;gap:10px;padding:6px 14px;border-radius:999px;border:1px solid rgba(96,165,250,0.4);background:rgba(96,165,250,0.1);font-size:0.78rem;margin-bottom:1rem;">
            <span style="width:14px;height:14px;border-radius:50%;border:2px solid #c084fc;display:inline-block;"></span>
            <span>Spatial Glass Engine · WebGL Ready</span>
          </div>
        `,
        extraCss: `
          body { background-image: radial-gradient(circle at 50% -10%, rgba(96,165,250,0.28), transparent 55%), radial-gradient(circle at 90% 80%, rgba(192,132,252,0.18), transparent 45%); }
          .bento-tile, .kpb-project-card, .kpb-service-card { backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
        `
      })
  },
  {
    id: 'holo-card-3d',
    file: 'holo-card-3d.html',
    name: 'Holographic Foil 3D',
    description: 'Iridescent holographic gradient borders with metallic specular sheen on 3D tilt.',
    categories: ['3d', 'dark', 'bento', 'designer'],
    navStyle: 'fixed-transparent',
    layoutType: '3d-stage',
    palette: ['#0a0910', '#f472b6', '#38bdf8', '#fafafa'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Holographic Foil 3D',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=Inter:wght@400;600&display=swap',
        arch: '3d-stage',
        theme: {
          bg: '#0a0910',
          surface: '#141221',
          primary: '#f472b6',
          secondary: '#38bdf8',
          text: '#fafafa',
          muted: '#a1a1aa',
          line: 'rgba(244,114,182,0.3)',
          radius: 20,
          headingFont: "'Bricolage Grotesque', sans-serif",
          btnText: '#0a0910'
        },
        extraCss: `
          .stage-3d-frame, .kpb-project-card {
            background: linear-gradient(145deg, rgba(244,114,182,0.14), rgba(56,189,248,0.12), #141221 60%);
            box-shadow: 0 24px 60px rgba(244,114,182,0.18);
          }
          .kpb-btn-primary { background: linear-gradient(135deg, #f472b6, #a855f7, #38bdf8); color: #0a0910; }
        `
      })
  },
  {
    id: 'wireframe-mesh-3d',
    file: 'wireframe-mesh-3d.html',
    name: 'Wireframe Mesh 3D',
    description: 'Interactive rotating 3D latitude/longitude wireframe sphere rendered on live canvas.',
    categories: ['3d', 'dark', 'developer'],
    navStyle: 'fixed-transparent',
    layoutType: '3d-stage',
    palette: ['#050811', '#06b6d4', '#818cf8', '#e2e8f0'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Wireframe Mesh 3D',
        fontsHref: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Space+Grotesk:wght@600;700&display=swap',
        arch: '3d-stage',
        canvasId: 'wireSphereCanvas',
        theme: {
          bg: '#050811',
          surface: 'rgba(13,19,34,0.86)',
          primary: '#06b6d4',
          secondary: '#818cf8',
          text: '#e2e8f0',
          muted: '#94a3b8',
          line: 'rgba(6,182,212,0.28)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#041218'
        },
        extraCanvasScript: `
          (function(){
            var c = document.getElementById('wireSphereCanvas');
            if (!c) return;
            var ctx = c.getContext('2d');
            function rsz(){ c.width = innerWidth; c.height = innerHeight; }
            rsz(); addEventListener('resize', rsz);
            var ang = 0;
            (function loop(){
              ang += 0.008;
              ctx.clearRect(0,0,c.width,c.height);
              var cx = c.width * 0.75, cy = c.height * 0.35, rad = Math.min(c.width, c.height) * 0.28;
              ctx.strokeStyle = 'rgba(6,182,212,0.28)';
              ctx.lineWidth = 1;
              for (var i = 0; i < 12; i++) {
                var a = ang + (i * Math.PI) / 6;
                var rx = Math.abs(Math.cos(a)) * rad;
                ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(4, rx), rad, 0, 0, Math.PI*2); ctx.stroke();
              }
              for (var j = -3; j <= 3; j++) {
                var ry = (j / 4) * rad;
                var r2 = Math.sqrt(Math.max(1, rad*rad - ry*ry));
                ctx.beginPath(); ctx.ellipse(cx, cy + ry, r2, r2 * 0.25, 0, 0, Math.PI*2); ctx.stroke();
              }
              requestAnimationFrame(loop);
            })();
          })();
        `
      })
  },
  {
    id: 'depth-parallax-3d',
    file: 'depth-parallax-3d.html',
    name: 'Depth Layer 3D',
    description: 'Layered soft-light architectural planes with multi-depth shadows and floating dock nav.',
    categories: ['3d', 'light', 'designer', 'portrait'],
    navStyle: 'centered',
    layoutType: '3d-stage',
    palette: ['#eef2f9', '#4f46e5', '#0ea5e9', '#0f172a'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Depth Layer 3D',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap',
        arch: 'floating-dock',
        theme: {
          bg: '#eef2f9',
          surface: '#ffffff',
          primary: '#4f46e5',
          secondary: '#0ea5e9',
          text: '#0f172a',
          muted: '#475569',
          line: 'rgba(15,23,42,0.1)',
          radius: 22,
          headingFont: "'Plus Jakarta Sans', sans-serif",
          btnText: '#ffffff'
        },
        extraCss: `
          .dock-portrait, .kpb-project-card { box-shadow: 0 28px 60px rgba(79,70,229,0.14), 0 8px 20px rgba(15,23,42,0.06); }
        `
      })
  },
  {
    id: 'cyber-grid-3d',
    file: 'cyber-grid-3d.html',
    name: 'Synth Horizon 3D',
    description: 'Outrun perspective laser grid horizon running live on canvas with glowing cyan chrome.',
    categories: ['3d', 'dark', 'creative', 'developer'],
    navStyle: 'fixed-transparent',
    layoutType: '3d-stage',
    palette: ['#090414', '#ec4899', '#22d3ee', '#fdf4ff'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Synth Horizon 3D',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800&family=Space+Grotesk:wght@400;600&display=swap',
        arch: '3d-stage',
        canvasId: 'synthGridCanvas',
        theme: {
          bg: '#090414',
          surface: 'rgba(22,10,44,0.85)',
          primary: '#ec4899',
          secondary: '#22d3ee',
          text: '#fdf4ff',
          muted: '#c4b5fd',
          line: 'rgba(236,72,153,0.34)',
          headingFont: "'Orbitron', sans-serif",
          btnText: '#ffffff'
        },
        extraCss: `
          .stage-3d-frame { border-color: #22d3ee; box-shadow: 0 0 36px rgba(34,211,238,0.28); }
        `,
        extraCanvasScript: `
          (function(){
            var c = document.getElementById('synthGridCanvas');
            if (!c) return;
            var ctx = c.getContext('2d');
            function rsz(){ c.width = innerWidth; c.height = innerHeight; }
            rsz(); addEventListener('resize', rsz);
            var offset = 0;
            (function loop(){
              offset = (offset + 0.6) % 40;
              ctx.clearRect(0,0,c.width,c.height);
              var hy = c.height * 0.56;
              ctx.strokeStyle = 'rgba(236,72,153,0.32)';
              for (var i = -12; i <= 12; i++) {
                ctx.beginPath(); ctx.moveTo(c.width/2 + i*25, hy); ctx.lineTo(c.width/2 + i*160, c.height); ctx.stroke();
              }
              ctx.strokeStyle = 'rgba(34,211,238,0.26)';
              for (var y = hy; y < c.height; y += 26) {
                var yy = y + (offset * 0.65);
                if (yy < c.height) { ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(c.width, yy); ctx.stroke(); }
              }
              requestAnimationFrame(loop);
            })();
          })();
        `
      })
  },
  {
    id: 'clay-morph-3d',
    file: 'clay-morph-3d.html',
    name: 'Claymorphism 3D',
    description: 'Soft sculpted clay 3D shadows, playful pill buttons, and warm apricot highlights.',
    categories: ['3d', 'light', 'bento', 'designer'],
    navStyle: 'centered',
    layoutType: '3d-stage',
    palette: ['#fdf7f2', '#f97316', '#8b5cf6', '#1e1b2e'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Claymorphism 3D',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=Plus+Jakarta+Sans:wght@400;600&display=swap',
        arch: 'bento-grid',
        theme: {
          bg: '#fdf7f2',
          surface: '#ffffff',
          primary: '#f97316',
          secondary: '#8b5cf6',
          text: '#1e1b2e',
          muted: '#645c75',
          line: 'rgba(249,115,22,0.16)',
          radius: 26,
          headingFont: "'Bricolage Grotesque', sans-serif",
          btnText: '#ffffff'
        },
        extraCss: `
          .bento-tile, .kpb-project-card, .kpb-service-card {
            box-shadow: inset -6px -6px 14px rgba(139,92,246,0.1), inset 6px 6px 14px #ffffff, 0 18px 38px rgba(30,27,46,0.08);
          }
          .kpb-btn-primary { box-shadow: 0 10px 22px rgba(249,115,22,0.32), inset 0 2px 4px rgba(255,255,255,0.45); border-radius: 999px; }
        `
      })
  }
];
