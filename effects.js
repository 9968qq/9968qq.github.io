/* ===== 极光流光背景 + 主题切换 ===== */

const THEMES = {
  aurora: {
    name: "极光蓝",
    bg: "#050b18",
    bgTop: "#071226",
    bgBottom: "#061423",
    surface: "rgba(13, 28, 52, 0.50)",
    surfaceHover: "rgba(20, 42, 76, 0.68)",
    border: "rgba(160, 210, 255, 0.20)",
    borderSubtle: "rgba(160, 210, 255, 0.10)",
    text: "#f0f6ff",
    textDim: "#a9c0dd",
    muted: "#7d97b8",
    accent: "#7dd3fc",
    accentLight: "#bae6fd",
    accentGhost: "rgba(125, 211, 252, 0.10)",
    accentGlow: "rgba(125, 211, 252, 0.32)",
    particle: "125, 211, 252",
    glow1: "80, 180, 230",
    glow2: "96, 165, 250",
    glow3: "196, 181, 253",
  },
  emerald: {
    name: "极光青",
    bg: "#04110f",
    bgTop: "#06191a",
    bgBottom: "#041312",
    surface: "rgba(10, 34, 32, 0.50)",
    surfaceHover: "rgba(14, 48, 44, 0.68)",
    border: "rgba(153, 246, 228, 0.20)",
    borderSubtle: "rgba(153, 246, 228, 0.10)",
    text: "#ecfffb",
    textDim: "#9ecbc3",
    muted: "#6e9a92",
    accent: "#5eead4",
    accentLight: "#99f6e4",
    accentGhost: "rgba(94, 234, 212, 0.10)",
    accentGlow: "rgba(94, 234, 212, 0.32)",
    particle: "94, 234, 212",
    glow1: "45, 212, 191",
    glow2: "52, 211, 153",
    glow3: "125, 211, 252",
  },
  violet: {
    name: "极光紫",
    bg: "#080818",
    bgTop: "#0c0c26",
    bgBottom: "#090b1c",
    surface: "rgba(24, 22, 54, 0.50)",
    surfaceHover: "rgba(36, 32, 80, 0.68)",
    border: "rgba(196, 181, 253, 0.22)",
    borderSubtle: "rgba(196, 181, 253, 0.11)",
    text: "#f4f1ff",
    textDim: "#b6abde",
    muted: "#8077aa",
    accent: "#c4b5fd",
    accentLight: "#ddd6fe",
    accentGhost: "rgba(196, 181, 253, 0.10)",
    accentGlow: "rgba(196, 181, 253, 0.34)",
    particle: "196, 181, 253",
    glow1: "139, 92, 246",
    glow2: "99, 102, 241",
    glow3: "240, 171, 252",
  },
  rose: {
    name: "霓虹粉",
    bg: "#120713",
    bgTop: "#1a0a1c",
    bgBottom: "#120814",
    surface: "rgba(44, 16, 46, 0.50)",
    surfaceHover: "rgba(64, 24, 66, 0.68)",
    border: "rgba(245, 208, 254, 0.20)",
    borderSubtle: "rgba(245, 208, 254, 0.10)",
    text: "#fff1ff",
    textDim: "#d8aad8",
    muted: "#a37aa6",
    accent: "#f0abfc",
    accentLight: "#f5d0fe",
    accentGhost: "rgba(240, 171, 252, 0.10)",
    accentGlow: "rgba(240, 171, 252, 0.34)",
    particle: "240, 171, 252",
    glow1: "232, 121, 249",
    glow2: "244, 114, 182",
    glow3: "125, 211, 252",
  },
  dusk: {
    name: "暮光橙",
    bg: "#100a06",
    bgTop: "#1a0f08",
    bgBottom: "#100b08",
    surface: "rgba(42, 26, 14, 0.50)",
    surfaceHover: "rgba(60, 38, 20, 0.68)",
    border: "rgba(254, 215, 170, 0.20)",
    borderSubtle: "rgba(254, 215, 170, 0.10)",
    text: "#fff6ec",
    textDim: "#d8b894",
    muted: "#a08464",
    accent: "#fdba74",
    accentLight: "#fed7aa",
    accentGhost: "rgba(253, 186, 116, 0.10)",
    accentGlow: "rgba(253, 186, 116, 0.34)",
    particle: "253, 186, 116",
    glow1: "251, 146, 60",
    glow2: "251, 113, 133",
    glow3: "253, 224, 71",
  },
  ice: {
    name: "冰川白",
    bg: "#06101c",
    bgTop: "#0a1728",
    bgBottom: "#07131f",
    surface: "rgba(16, 34, 56, 0.50)",
    surfaceHover: "rgba(24, 48, 78, 0.68)",
    border: "rgba(224, 242, 254, 0.22)",
    borderSubtle: "rgba(224, 242, 254, 0.10)",
    text: "#f5fbff",
    textDim: "#b3cde3",
    muted: "#7f9bb5",
    accent: "#e0f2fe",
    accentLight: "#f0f9ff",
    accentGhost: "rgba(224, 242, 254, 0.10)",
    accentGlow: "rgba(224, 242, 254, 0.34)",
    particle: "224, 242, 254",
    glow1: "186, 230, 253",
    glow2: "125, 211, 252",
    glow3: "165, 180, 252",
  },
};

const THEME_KEY = "portfolio-theme";
const DEFAULT_THEME = "aurora";
const savedTheme = localStorage.getItem(THEME_KEY);
let currentTheme = THEMES[savedTheme] ? savedTheme : DEFAULT_THEME;

function toRGB(csv) {
  return csv.split(",").map((v) => parseFloat(v.trim()) || 0);
}
function rgba(rgb, a) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
}

// 极光配色变量 —— 供 applyTheme() 和动画循环共用
let accentRGB = toRGB(THEMES[currentTheme].particle);
let glow2RGB  = toRGB(THEMES[currentTheme].glow2);
let glow3RGB  = toRGB(THEMES[currentTheme].glow3);

function buildBgImage(t) {
  const image = [
    `radial-gradient(ellipse 900px 640px at 78% 10%, rgba(${t.glow1}, 0.16) 0%, transparent 60%)`,
    `radial-gradient(ellipse 820px 620px at 102% 86%, rgba(${t.glow2}, 0.20) 0%, transparent 62%)`,
    `linear-gradient(160deg, ${t.bgTop} 0%, ${t.bg} 45%, ${t.bgBottom} 100%)`,
  ].join(", ");
  const size = "100% 100%, 100% 100%, 100% 100%";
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

  accentRGB = toRGB(t.particle);
  glow2RGB  = toRGB(t.glow2);
  glow3RGB  = toRGB(t.glow3);

  document.querySelectorAll(".swatch").forEach((el) => {
    el.classList.toggle("active", el.dataset.theme === currentTheme);
  });
}

function buildSwatches() {
  const container = document.getElementById("theme-swatches");
  container.innerHTML = Object.entries(THEMES)
    .map(([id, t]) =>
      `<button class="swatch${id === currentTheme ? " active" : ""}" data-theme="${id}" aria-label="${t.name}" title="${t.name}"><span style="background:linear-gradient(135deg, ${t.bgTop} 40%, ${t.accent} 100%)"></span></button>`)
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

// ═══════════════ 极光流带背景（Canvas 动态绘制） ═══════════════
const canvas = document.getElementById("aurora-canvas");
const ctx = canvas.getContext("2d");

let W = window.innerWidth;
let H = window.innerHeight;
let mx = 0, my = 0;          // 当前视差偏移
let tmx = 0, tmy = 0;        // 目标视差偏移

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.floor(W * dpr);
  canvas.height = Math.floor(H * dpr);
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);

window.addEventListener("mousemove", (e) => {
  tmx = (e.clientX / W - 0.5) * 2;
  tmy = (e.clientY / H - 0.5) * 2;
});
window.addEventListener("mouseleave", () => { tmx = 0; tmy = 0; });
window.addEventListener("touchmove", (e) => {
  if (!e.touches.length) return;
  tmx = (e.touches[0].clientX / W - 0.5) * 2;
  tmy = (e.touches[0].clientY / H - 0.5) * 2;
}, { passive: true });
window.addEventListener("touchend", () => { tmx = 0; tmy = 0; });

// —— 三次贝塞尔工具 ——
function bezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return {
    x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
    y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
  };
}
function bezierD(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return {
    x: 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y),
  };
}

// —— 流带定义（坐标为视口比例） ——
const RIBBONS = [
  // 主玻璃流带：从右上斜切到下方
  {
    p: [[1.04, -0.16], [0.72, 0.14], [0.55, 0.55], [0.74, 1.14]],
    width: 0.31, alpha: 0.20, phase: 0.0, speed: 0.23, sway: 0.045, aw: 1.7,
  },
  // 后方副带
  {
    p: [[1.12, 0.00], [0.84, 0.30], [0.72, 0.66], [0.98, 1.16]],
    width: 0.24, alpha: 0.13, phase: 1.7, speed: 0.19, sway: 0.04, aw: 1.3,
  },
  // 内侧窄流带
  {
    p: [[1.08, -0.22], [0.76, 0.12], [0.60, 0.52], [0.80, 1.10]],
    width: 0.14, alpha: 0.09, phase: 3.1, speed: 0.27, sway: 0.05, aw: 1.2,
  },
  // 右下角流带
  {
    p: [[1.22, 0.52], [0.92, 0.68], [0.86, 0.94], [1.16, 1.26]],
    width: 0.22, alpha: 0.11, phase: 4.4, speed: 0.21, sway: 0.035, aw: 1.3,
  },
];

// —— 细光弧定义 ——
const STREAKS = [
  { a: [0.28, 0.96], c: [0.62, 0.52], b: [0.90, -0.02], w: 1.4, alpha: 0.55, phase: 0.3, speed: 0.15, amp: 0.035 },
  { a: [0.40, 1.00], c: [0.70, 0.60], b: [0.95, 0.10], w: 1.0, alpha: 0.38, phase: 1.9, speed: 0.12, amp: 0.03 },
  { a: [0.16, 0.86], c: [0.52, 0.46], b: [0.82, 0.02], w: 0.9, alpha: 0.32, phase: 3.4, speed: 0.17, amp: 0.028 },
  { a: [0.56, 0.96], c: [0.76, 0.72], b: [1.00, 0.34], w: 1.1, alpha: 0.34, phase: 5.0, speed: 0.14, amp: 0.026 },
];

// 每根流带预计算边线采样点
function ribbonPoints(r, time, px, py) {
  const fr = r.p;
  const pts = fr.map((p, i) => {
    let x = p[0] * W, y = p[1] * H;
    if (i === 0) { x += Math.sin(time * 0.17 + r.phase) * r.sway * 0.5 * W; y += Math.cos(time * 0.13 + r.phase) * 0.02 * H; }
    if (i === 1) { x += Math.sin(time * r.speed + r.phase) * r.sway * W; y += Math.cos(time * 0.21 + r.phase) * 0.03 * H; }
    if (i === 2) { x += Math.cos(time * r.speed * 0.82 + r.phase) * r.sway * 1.2 * W; y += Math.sin(time * 0.18 + r.phase) * 0.025 * H; }
    if (i === 3) { x += Math.sin(time * 0.15 + r.phase) * r.sway * 0.6 * W; }
    return { x: x + px, y: y + py };
  });
  return pts;
}

function drawRibbon(r, time, px, py) {
  const pts = ribbonPoints(r, time, px, py);
  const N = W < 760 ? 36 : 56;
  const top = [], bot = [], mid = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const c = bezier(pts[0], pts[1], pts[2], pts[3], t);
    const d = bezierD(pts[0], pts[1], pts[2], pts[3], t);
    const len = Math.hypot(d.x, d.y) || 1;
    const nx = -d.y / len, ny = d.x / len;
    const breathe = 0.70 + 0.30 * Math.sin(time * 0.55 + r.phase + t * 2.6);
    const half = r.width * W * Math.pow(Math.sin(Math.PI * t), 0.85) * breathe * 0.5;
    top.push({ x: c.x + nx * half, y: c.y + ny * half });
    bot.push({ x: c.x - nx * half, y: c.y - ny * half });
    mid.push({ x: c.x, y: c.y });
  }

  // 半透明玻璃填充
  ctx.beginPath();
  ctx.moveTo(top[0].x, top[0].y);
  for (let i = 1; i <= N; i++) ctx.lineTo(top[i].x, top[i].y);
  for (let i = N; i >= 0; i--) ctx.lineTo(bot[i].x, bot[i].y);
  ctx.closePath();

  const g = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[3].x, pts[3].y);
  g.addColorStop(0.00, `rgba(210, 240, 255, 0)`);
  g.addColorStop(0.20, rgba(accentRGB, r.alpha * 0.50));
  g.addColorStop(0.44, `rgba(224, 242, 255, ${r.alpha * 1.05})`);
  g.addColorStop(0.66, `rgba(240, 248, 255, ${r.alpha * 1.10})`);
  g.addColorStop(0.84, rgba(glow3RGB, r.alpha * 0.85));
  g.addColorStop(1.00, `rgba(190, 230, 255, 0)`);
  ctx.fillStyle = g;
  ctx.fill();

  // 玻璃夹层：中间更亮的一层，模拟厚玻璃折射
  ctx.beginPath();
  ctx.moveTo(mid[0].x + (top[0].x - mid[0].x) * 0.45, mid[0].y + (top[0].y - mid[0].y) * 0.45);
  for (let i = 1; i <= N; i++) {
    ctx.lineTo(mid[i].x + (top[i].x - mid[i].x) * 0.45, mid[i].y + (top[i].y - mid[i].y) * 0.45);
  }
  for (let i = N; i >= 0; i--) {
    ctx.lineTo(mid[i].x + (bot[i].x - mid[i].x) * 0.45, mid[i].y + (bot[i].y - mid[i].y) * 0.45);
  }
  ctx.closePath();
  const gi = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[3].x, pts[3].y);
  gi.addColorStop(0.00, `rgba(230, 245, 255, 0)`);
  gi.addColorStop(0.42, `rgba(225, 242, 255, ${r.alpha * 0.55})`);
  gi.addColorStop(0.64, `rgba(255, 255, 255, ${r.alpha * 0.62})`);
  gi.addColorStop(0.84, rgba(glow3RGB, r.alpha * 0.45));
  gi.addColorStop(1.00, `rgba(230, 245, 255, 0)`);
  ctx.fillStyle = gi;
  ctx.fill();

  // 边缘流光
  strokeFlow(top, pts, r.alpha, r.aw, time, r.phase);
  strokeFlow(bot, pts, r.alpha * 0.72, r.aw * 0.8, time, r.phase + 0.6);
  // 内部玻璃高光线
  ctx.beginPath();
  ctx.moveTo(mid[0].x, mid[0].y);
  for (let i = 1; i <= N; i++) ctx.lineTo(mid[i].x, mid[i].y);
  const gm = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[3].x, pts[3].y);
  gm.addColorStop(0, `rgba(255,255,255,0)`);
  gm.addColorStop(0.4, `rgba(255,255,255,${r.alpha * 0.35})`);
  gm.addColorStop(0.7, rgba(glow3RGB, r.alpha * 0.4));
  gm.addColorStop(1, `rgba(255,255,255,0)`);
  ctx.strokeStyle = gm;
  ctx.lineWidth = 0.7;
  ctx.stroke();
}

function strokeFlow(edge, pts, alpha, width, time, phase) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(edge[0].x, edge[0].y);
  for (let i = 1; i < edge.length; i++) ctx.lineTo(edge[i].x, edge[i].y);

  const shift = (Math.sin(time * 0.35 + phase) + 1) * 0.5;
  const g = ctx.createLinearGradient(edge[0].x, edge[0].y, edge[edge.length - 1].x, edge[edge.length - 1].y);
  const a = Math.min(1, alpha * 8.5);
  g.addColorStop(0.00, `rgba(180, 225, 255, 0)`);
  g.addColorStop(Math.max(0.05, 0.12 + shift * 0.06), rgba(accentRGB, a * 0.55));
  g.addColorStop(0.42, `rgba(240, 250, 255, ${a})`);
  g.addColorStop(0.60, rgba(glow3RGB, a * 0.95));
  g.addColorStop(0.80, rgba(glow2RGB, a * 0.7));
  g.addColorStop(1.00, `rgba(180, 225, 255, 0)`);

  ctx.strokeStyle = g;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.shadowColor = rgba(accentRGB, 0.85);
  ctx.shadowBlur = 14;
  ctx.stroke();
  ctx.restore();
}

// 细光弧
function drawStreak(s, time, px, py) {
  const a = { x: s.a[0] * W + px * 0.8, y: s.a[1] * H + py * 0.8 };
  const b = { x: s.b[0] * W + px * 0.8, y: s.b[1] * H + py * 0.8 };
  const c = {
    x: (s.c[0] + Math.sin(time * s.speed + s.phase) * s.amp) * W + px,
    y: (s.c[1] + Math.cos(time * s.speed * 0.8 + s.phase) * s.amp) * H + py,
  };

  ctx.save();
  ctx.beginPath();
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const u = 1 - t;
    const x = u * u * a.x + 2 * u * t * c.x + t * t * b.x;
    const y = u * u * a.y + 2 * u * t * c.y + t * t * b.y;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
  const a0 = s.alpha * (0.75 + 0.25 * Math.sin(time * 0.45 + s.phase));
  g.addColorStop(0.00, `rgba(200, 235, 255, 0)`);
  g.addColorStop(0.30, rgba(accentRGB, a0 * 0.45));
  g.addColorStop(0.55, `rgba(255, 255, 255, ${a0})`);
  g.addColorStop(0.78, rgba(glow3RGB, a0 * 0.6));
  g.addColorStop(1.00, `rgba(200, 235, 255, 0)`);
  ctx.strokeStyle = g;
  ctx.lineWidth = s.w;
  ctx.lineCap = "round";
  ctx.shadowColor = rgba(accentRGB, 0.9);
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.restore();
}

// 柔和光晕
function drawOrbs(time) {
  const breathe = 0.85 + 0.15 * Math.sin(time * 0.5);
  let g = ctx.createRadialGradient(W * 0.80, H * 0.12, 0, W * 0.80, H * 0.12, W * 0.42 * breathe);
  g.addColorStop(0, rgba(accentRGB, 0.16));
  g.addColorStop(0.5, rgba(glow2RGB, 0.07));
  g.addColorStop(1, rgba(glow2RGB, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(W * 1.02, H * 0.86, 0, W * 1.02, H * 0.86, W * 0.5 * (1.7 - breathe * 0.7));
  g.addColorStop(0, rgba(glow2RGB, 0.16));
  g.addColorStop(0.5, rgba(accentRGB, 0.06));
  g.addColorStop(1, rgba(glow2RGB, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function render(time) {
  mx += (tmx - mx) * 0.045;
  my += (tmy - my) * 0.045;
  const px = mx * 22;
  const py = my * 16;

  ctx.clearRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter";

  drawOrbs(time);
  for (const r of RIBBONS) drawRibbon(r, time, px, py);
  for (const s of STREAKS) drawStreak(s, time, px, py);

  ctx.globalCompositeOperation = "source-over";
}

const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

resize();

if (reduceMotion) {
  render(8);
} else {
  const start = performance.now();
  let rafId = 0;
  const loop = (now) => {
    render((now - start) / 1000);
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(loop);
    }
  });
}