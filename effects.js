/* ===== 粒子网络 + 星海科技背景主题 ===== */

const THEMES = {
  cyber: {
    name: "星穹青",
    bg: "#060c1a",
    surface: "rgba(13, 27, 52, 0.72)",
    surfaceHover: "rgba(20, 40, 78, 0.85)",
    border: "rgba(64, 160, 255, 0.24)",
    borderSubtle: "rgba(64, 160, 255, 0.13)",
    text: "#e8f2ff",
    textDim: "#9db6da",
    muted: "#6f8bb2",
    accent: "#22d3ee",
    accentLight: "#67e8f9",
    accentGhost: "rgba(34, 211, 238, 0.10)",
    accentGlow: "rgba(34, 211, 238, 0.35)",
    particle: "34, 211, 238",
    particleLine: "34, 211, 238",
    glow1: "34, 211, 238",
    glow2: "59, 130, 246",
    glow3: "139, 92, 246",
  },
  emerald: {
    name: "量子绿",
    bg: "#04110f",
    surface: "rgba(10, 34, 30, 0.72)",
    surfaceHover: "rgba(14, 48, 42, 0.85)",
    border: "rgba(52, 211, 153, 0.24)",
    borderSubtle: "rgba(52, 211, 153, 0.13)",
    text: "#e6fff7",
    textDim: "#93cbb8",
    muted: "#5f9384",
    accent: "#34d399",
    accentLight: "#6ee7b7",
    accentGhost: "rgba(52, 211, 153, 0.10)",
    accentGlow: "rgba(52, 211, 153, 0.35)",
    particle: "52, 211, 153",
    particleLine: "52, 211, 153",
    glow1: "52, 211, 153",
    glow2: "16, 185, 129",
    glow3: "45, 212, 191",
  },
  violet: {
    name: "星云紫",
    bg: "#0a0818",
    surface: "rgba(26, 20, 56, 0.72)",
    surfaceHover: "rgba(38, 30, 82, 0.85)",
    border: "rgba(167, 139, 250, 0.26)",
    borderSubtle: "rgba(167, 139, 250, 0.14)",
    text: "#f0ebff",
    textDim: "#b3a6d9",
    muted: "#7c6ea8",
    accent: "#a78bfa",
    accentLight: "#c4b5fd",
    accentGhost: "rgba(167, 139, 250, 0.10)",
    accentGlow: "rgba(167, 139, 250, 0.38)",
    particle: "167, 139, 250",
    particleLine: "167, 139, 250",
    glow1: "167, 139, 250",
    glow2: "99, 102, 241",
    glow3: "244, 114, 182",
  },
  crimson: {
    name: "赤焰红",
    bg: "#12060b",
    surface: "rgba(42, 14, 24, 0.72)",
    surfaceHover: "rgba(60, 20, 34, 0.85)",
    border: "rgba(251, 113, 133, 0.26)",
    borderSubtle: "rgba(251, 113, 133, 0.14)",
    text: "#fff0f3",
    textDim: "#d6a3af",
    muted: "#a06b78",
    accent: "#fb7185",
    accentLight: "#fda4af",
    accentGhost: "rgba(251, 113, 133, 0.10)",
    accentGlow: "rgba(251, 113, 133, 0.38)",
    particle: "251, 113, 133",
    particleLine: "251, 113, 133",
    glow1: "251, 113, 133",
    glow2: "244, 63, 94",
    glow3: "251, 146, 60",
  },
  amber: {
    name: "琥珀金",
    bg: "#100b04",
    surface: "rgba(38, 28, 10, 0.72)",
    surfaceHover: "rgba(56, 42, 14, 0.85)",
    border: "rgba(251, 191, 36, 0.26)",
    borderSubtle: "rgba(251, 191, 36, 0.14)",
    text: "#fff8e6",
    textDim: "#d4bb8a",
    muted: "#9c8458",
    accent: "#fbbf24",
    accentLight: "#fcd34d",
    accentGhost: "rgba(251, 191, 36, 0.10)",
    accentGlow: "rgba(251, 191, 36, 0.38)",
    particle: "251, 191, 36",
    particleLine: "251, 191, 36",
    glow1: "251, 191, 36",
    glow2: "245, 158, 11",
    glow3: "251, 113, 133",
  },
  ice: {
    name: "极地冰",
    bg: "#06101c",
    surface: "rgba(12, 32, 56, 0.72)",
    surfaceHover: "rgba(18, 46, 80, 0.85)",
    border: "rgba(125, 211, 252, 0.26)",
    borderSubtle: "rgba(125, 211, 252, 0.14)",
    text: "#eef7ff",
    textDim: "#9fc2e0",
    muted: "#6a8cab",
    accent: "#7dd3fc",
    accentLight: "#bae6fd",
    accentGhost: "rgba(125, 211, 252, 0.10)",
    accentGlow: "rgba(125, 211, 252, 0.38)",
    particle: "125, 211, 252",
    particleLine: "125, 211, 252",
    glow1: "125, 211, 252",
    glow2: "56, 189, 248",
    glow3: "129, 140, 248",
  },
};

const THEME_KEY = "portfolio-theme";
const DEFAULT_THEME = "cyber";
const savedTheme = localStorage.getItem(THEME_KEY);
let currentTheme = THEMES[savedTheme] ? savedTheme : DEFAULT_THEME;

// 粒子颜色变量 —— 提前声明，供 applyTheme() 和粒子循环共用
let particleRGB = THEMES[currentTheme].particle;
let lineRGB    = THEMES[currentTheme].particleLine;

function buildBgImage(t) {
  const image = [
    `radial-gradient(ellipse 900px 620px at 82% -5%, rgba(${t.glow1}, 0.18) 0%, transparent 62%)`,
    `radial-gradient(ellipse 700px 560px at 0% 62%, rgba(${t.glow2}, 0.16) 0%, transparent 60%)`,
    `radial-gradient(ellipse 640px 480px at 96% 92%, rgba(${t.glow3}, 0.14) 0%, transparent 62%)`,
    `linear-gradient(180deg, rgba(${t.glow1}, 0.05) 0%, transparent 42%)`,
    `linear-gradient(rgba(${t.glow1}, 0.045) 1px, transparent 1px)`,
    `linear-gradient(90deg, rgba(${t.glow1}, 0.045) 1px, transparent 1px)`,
  ].join(", ");
  const size = "100% 100%, 100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px";
  return { image, size };
}

function applyTheme(id) {
  const t = THEMES[id] ? THEMES[id] : THEMES[DEFAULT_THEME];
  currentTheme = THEMES[id] ? id : DEFAULT_THEME;
  localStorage.setItem(THEME_KEY, currentTheme);

  const root = document.documentElement;
  root.style.setProperty("--bg", t.bg);
  root.style.setProperty("--surface", t.surface);
  root.style.setProperty("--surface-hover", t.surfaceHover);
  root.style.setProperty("--border", t.border);
  root.style.setProperty("--border-subtle", t.borderSubtle);
  root.style.setProperty("--text", t.text);
  root.style.setProperty("--text-dim", t.textDim);
  root.style.setProperty("--muted", t.muted);
  root.style.setProperty("--cyan", t.accent);
  root.style.setProperty("--cyan-light", t.accentLight);
  root.style.setProperty("--cyan-ghost", t.accentGhost);
  root.style.setProperty("--cyan-glow", t.accentGlow);

  const bg = buildBgImage(t);
  document.body.style.backgroundColor = t.bg;
  document.body.style.backgroundImage = bg.image;
  document.body.style.backgroundSize = bg.size;

  particleRGB = t.particle;
  lineRGB     = t.particleLine;

  document.querySelectorAll(".swatch").forEach((el) => {
    el.classList.toggle("active", el.dataset.theme === currentTheme);
  });
}

function buildSwatches() {
  const container = document.getElementById("theme-swatches");
  container.innerHTML = Object.entries(THEMES)
    .map(([id, t]) =>
      `<button class="swatch${id === currentTheme ? " active" : ""}" data-theme="${id}" aria-label="${t.name}" title="${t.name}"><span style="background:linear-gradient(135deg, ${t.bg} 48%, ${t.accent} 52%)"></span></button>`)
    .join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".swatch");
    if (!btn) return;
    applyTheme(btn.dataset.theme);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  buildSwatches();
  applyTheme(currentTheme);

  const toggle = document.querySelector(".theme-toggle");
  const picker = document.querySelector(".theme-picker");
  if (toggle && picker) {
    toggle.addEventListener("click", () => picker.classList.toggle("open"));
    document.addEventListener("click", (e) => {
      if (!picker.contains(e.target)) picker.classList.remove("open");
    });
  }
});

// ═══════════════ 粒子系统 ═══════════════
const canvas = document.getElementById("particle-canvas");
const ctx    = canvas.getContext("2d");

const PARTICLE_COUNT = 70;
const CONNECT_DIST   = 135;
const MOUSE_RADIUS   = 200;
const MOUSE_FORCE    = 0.028;

let particles = [];
let mouse     = { x: -9999, y: -9999 };

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = document.body.scrollHeight;
}
window.addEventListener("resize", resize);
window.addEventListener("scroll", () => { canvas.height = document.body.scrollHeight; });

document.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY + window.scrollY;
});
document.addEventListener("mouseleave", () => { mouse.x = -9999; mouse.y = -9999; });
document.addEventListener("touchmove", (e) => {
  mouse.x = e.touches[0].clientX;
  mouse.y = e.touches[0].clientY + window.scrollY;
}, { passive: true });
document.addEventListener("touchend", () => { mouse.x = -9999; mouse.y = -9999; });

function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 1.6 + 0.8,
    opacity: Math.random() * 0.35 + 0.25,
  };
}

particles = Array.from({ length: PARTICLE_COUNT }, createParticle);

(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < -30) p.x = canvas.width + 30;
    if (p.x > canvas.width + 30) p.x = -30;
    if (p.y < -30) p.y = canvas.height + 30;
    if (p.y > canvas.height + 30) p.y = -30;

    const dxm = p.x - mouse.x;
    const dym = p.y - mouse.y;
    const distM = Math.sqrt(dxm * dxm + dym * dym);
    if (distM < MOUSE_RADIUS && distM > 0) {
      const force = ((MOUSE_RADIUS - distM) / MOUSE_RADIUS) * MOUSE_FORCE;
      p.vx += (dxm / distM) * force;
      p.vy += (dym / distM) * force;
    }
    p.vx *= 0.999;
    p.vy *= 0.999;
    const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
    if (speed > 1.0) {
      p.vx = (p.vx / speed) * 1.0;
      p.vy = (p.vy / speed) * 1.0;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${particleRGB}, ${p.opacity})`;
    ctx.shadowColor = `rgba(${particleRGB}, 0.8)`;
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.shadowBlur = 0;

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < CONNECT_DIST) {
        const alpha = (1 - dist / CONNECT_DIST) * 0.26;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(${lineRGB}, ${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }

  if (mouse.x > 0 && mouse.y > 0) {
    const grd = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_RADIUS);
    grd.addColorStop(0,   `rgba(${particleRGB}, 0.10)`);
    grd.addColorStop(0.5, `rgba(${particleRGB}, 0.04)`);
    grd.addColorStop(1,   `rgba(${particleRGB}, 0)`);
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, MOUSE_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();
  }

  requestAnimationFrame(draw);
})();

resize();