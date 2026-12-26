/* ===== 水流动态背景 + 主题切换 ===== */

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

// 水流配色变量 —— 供 applyTheme() 和动画循环共用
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

// ═══════════════ 自顶向下水流动态背景（Canvas 绘制） ═══════════════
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

// —— 水流主带定义（纵向水幕，自上而下流动） ——
const STREAMS = [
  // x: 横向位置比例  w: 宽度比例  alpha: 基础透明度  amp: 横向摆动幅度比例
  // speed: 向下流动速度(px/s)  pulse: 流光亮带长度(px)  tilt: 整体倾斜
  { x: 0.14, w: 0.085, alpha: 0.048, amp: 0.018, speed: 52,  phase: 0.4, tilt:  0.010, pulse: 380 },
  { x: 0.33, w: 0.120, alpha: 0.072, amp: 0.024, speed: 66,  phase: 1.7, tilt: -0.014, pulse: 470 },
  { x: 0.53, w: 0.150, alpha: 0.120, amp: 0.030, speed: 78,  phase: 3.0, tilt:  0.016, pulse: 540 },
  { x: 0.73, w: 0.190, alpha: 0.155, amp: 0.034, speed: 92,  phase: 4.3, tilt: -0.012, pulse: 620 },
  { x: 0.90, w: 0.140, alpha: 0.120, amp: 0.028, speed: 72,  phase: 5.6, tilt:  0.012, pulse: 500 },
];

// —— 细水流光线定义 ——
const LINES = [
  { x: 0.06, amp: 0.012, seg: 110, gap: 210, speed: 85,  w: 1.0, alpha: 0.28, phase: 0.2 },
  { x: 0.22, amp: 0.016, seg: 140, gap: 240, speed: 105, w: 1.2, alpha: 0.36, phase: 1.1 },
  { x: 0.41, amp: 0.020, seg: 160, gap: 260, speed: 120, w: 1.4, alpha: 0.42, phase: 2.3 },
  { x: 0.62, amp: 0.022, seg: 180, gap: 280, speed: 132, w: 1.5, alpha: 0.46, phase: 3.5 },
  { x: 0.82, amp: 0.020, seg: 170, gap: 250, speed: 118, w: 1.4, alpha: 0.44, phase: 4.6 },
  { x: 0.97, amp: 0.014, seg: 130, gap: 230, speed: 96,  w: 1.1, alpha: 0.34, phase: 5.4 },
  { x: 0.27, amp: 0.010, seg: 90,  gap: 300, speed: 70,  w: 0.9, alpha: 0.24, phase: 2.9 },
  { x: 0.47, amp: 0.012, seg: 100, gap: 320, speed: 80,  w: 0.9, alpha: 0.26, phase: 0.9 },
  { x: 0.88, amp: 0.012, seg: 100, gap: 300, speed: 84,  w: 0.9, alpha: 0.26, phase: 1.9 },
];

// —— 水滴/气泡粒子 ——
const DROPS = Array.from({ length: 42 }, () => ({
  xf: Math.random(),
  y0: Math.random() * 1400,
  speed: 40 + Math.random() * 90,
  r: Math.random() * 1.5 + 0.7,
  alpha: Math.random() * 0.35 + 0.2,
  sway: Math.random() * 10 + 4,
  phase: Math.random() * Math.PI * 2,
}));

function streamCenterX(s, y, time, px, py) {
  const yy = y + py;
  return s.x * W + px +
    Math.sin(yy * 0.0105 + time * 0.75 + s.phase) * s.amp * W +
    Math.sin(yy * 0.019 - time * 0.55 + s.phase * 1.9) * s.amp * 0.42 * W +
    s.tilt * (yy / H - 0.5) * W;
}
function streamHalfWidth(s, y, time) {
  return s.w * W * 0.5 * (0.78 + 0.22 * Math.sin(y * 0.0075 + time * 0.65 + s.phase));
}

function drawStream(s, time, px, py) {
  const step = W < 760 ? 26 : 20;
  const top = -50, bottom = H + 50;
  const left = [], right = [], mid = [];
  for (let y = top; y <= bottom; y += step) {
    const c = streamCenterX(s, y, time, px, py);
    const hw = streamHalfWidth(s, y, time);
    left.push({ x: c - hw, y });
    right.push({ x: c + hw, y });
    mid.push({ x: c, y });
  }

  // 1) 水带主体
  ctx.beginPath();
  ctx.moveTo(right[0].x, right[0].y);
  for (let i = 1; i < right.length; i++) ctx.lineTo(right[i].x, right[i].y);
  for (let i = left.length - 1; i >= 0; i--) ctx.lineTo(left[i].x, left[i].y);
  ctx.closePath();

  const a = s.alpha;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.00, `rgba(190, 230, 255, 0)`);
  g.addColorStop(0.08, rgba(accentRGB, a * 0.55));
  g.addColorStop(0.34, `rgba(222, 244, 255, ${a})`);
  g.addColorStop(0.62, `rgba(240, 250, 255, ${a * 1.08})`);
  g.addColorStop(0.86, rgba(glow3RGB, a * 0.78));
  g.addColorStop(1.00, `rgba(190, 230, 255, 0)`);
  ctx.fillStyle = g;
  ctx.fill();

  // 2) 水带内部自上而下滑落的流光亮带（裁剪在水带形状内）
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(right[0].x, right[0].y);
  for (let i = 1; i < right.length; i++) ctx.lineTo(right[i].x, right[i].y);
  for (let i = left.length - 1; i >= 0; i--) ctx.lineTo(left[i].x, left[i].y);
  ctx.closePath();
  ctx.clip();

  const period = s.pulse * 1.55;
  const shift = (time * s.speed) % period;
  for (let y0 = -period + shift; y0 < H + period; y0 += period) {
    const gp = ctx.createLinearGradient(0, y0, 0, y0 + s.pulse);
    gp.addColorStop(0.00, `rgba(255, 255, 255, 0)`);
    gp.addColorStop(0.45, rgba(accentRGB, Math.min(1, a * 1.5)));
    gp.addColorStop(0.72, `rgba(246, 252, 255, ${Math.min(1, a * 2.1)})`);
    gp.addColorStop(1.00, `rgba(255, 255, 255, 0)`);
    ctx.fillStyle = gp;
    ctx.fillRect(0, y0, W, s.pulse);
  }

  // 3) 水带内部的纵向水丝（向下流动的虚线）
  for (const off of [-0.42, 0.08, 0.46]) {
    ctx.beginPath();
    for (let i = 0; i < mid.length; i++) {
      const x = mid[i].x + (right[i].x - mid[i].x) * off;
      if (i === 0) ctx.moveTo(x, mid[i].y); else ctx.lineTo(x, mid[i].y);
    }
    const gt = ctx.createLinearGradient(0, 0, 0, H);
    gt.addColorStop(0, `rgba(255,255,255,0)`);
    gt.addColorStop(0.15, `rgba(240, 250, 255, ${Math.min(0.8, a * 3.2)})`);
    gt.addColorStop(0.85, `rgba(240, 250, 255, ${Math.min(0.8, a * 3.2)})`);
    gt.addColorStop(1, `rgba(255,255,255,0)`);
    ctx.strokeStyle = gt;
    ctx.lineWidth = off === 0.08 ? 1.1 : 0.8;
    ctx.setLineDash([88, 190]);
    ctx.lineDashOffset = -(time * s.speed * 1.35);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();

  // 4) 两侧流光边缘
  strokeEdge(left, s.alpha, 1.3, time);
  strokeEdge(right, s.alpha, 1.5, time);
}

function strokeEdge(edge, alpha, width, time) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(edge[0].x, edge[0].y);
  for (let i = 1; i < edge.length; i++) ctx.lineTo(edge[i].x, edge[i].y);

  const a = Math.min(1, alpha * 6.2);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.00, `rgba(180, 225, 255, 0)`);
  g.addColorStop(0.10, rgba(accentRGB, a * 0.55));
  g.addColorStop(0.42, `rgba(240, 250, 255, ${a})`);
  g.addColorStop(0.66, rgba(glow3RGB, a * 0.9));
  g.addColorStop(0.88, rgba(glow2RGB, a * 0.6));
  g.addColorStop(1.00, `rgba(180, 225, 255, 0)`);

  ctx.strokeStyle = g;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.shadowColor = rgba(accentRGB, 0.85);
  ctx.shadowBlur = 13;
  ctx.stroke();
  ctx.restore();
}

// 细水流光线：沿纵向波浪线向下滑动的光段
function drawLine(l, time, px, py) {
  ctx.save();
  ctx.beginPath();
  const step = 24;
  for (let y = -30; y <= H + 30; y += step) {
    const x = l.x * W + px * 0.85 +
      Math.sin((y + py) * 0.011 + time * 0.6 + l.phase) * l.amp * W +
      Math.sin((y + py) * 0.02 - time * 0.4 + l.phase * 2.1) * l.amp * 0.4 * W;
    if (y === -30) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  const a = l.alpha * (0.78 + 0.22 * Math.sin(time * 0.5 + l.phase));
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.00, `rgba(200, 235, 255, 0)`);
  g.addColorStop(0.12, rgba(accentRGB, a * 0.65));
  g.addColorStop(0.50, `rgba(250, 253, 255, ${a})`);
  g.addColorStop(0.86, rgba(glow3RGB, a * 0.7));
  g.addColorStop(1.00, `rgba(200, 235, 255, 0)`);
  ctx.strokeStyle = g;
  ctx.lineWidth = l.w;
  ctx.lineCap = "round";
  ctx.setLineDash([l.seg, l.gap]);
  ctx.lineDashOffset = -(time * l.speed);
  ctx.shadowColor = rgba(accentRGB, 0.9);
  ctx.shadowBlur = 9;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

// 向下坠落的水滴
function drawDrops(time, px) {
  const span = H + 120;
  for (const d of DROPS) {
    const y = ((d.y0 + time * d.speed) % span) - 60;
    const x = d.xf * W + px * 0.6 + Math.sin(time * 0.9 + d.phase) * d.sway;
    // 首尾淡入淡出
    const edge = Math.min(1, Math.max(0, y / 90)) * Math.min(1, Math.max(0, (H - y) / 120));
    if (edge <= 0.01) continue;
    ctx.beginPath();
    ctx.arc(x, y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = rgba(accentRGB, d.alpha * edge);
    ctx.shadowColor = rgba(accentRGB, 0.8);
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

// 柔和光晕
function drawOrbs(time) {
  const breathe = 0.85 + 0.15 * Math.sin(time * 0.5);
  let g = ctx.createRadialGradient(W * 0.78, H * 0.12, 0, W * 0.78, H * 0.12, W * 0.42 * breathe);
  g.addColorStop(0, rgba(accentRGB, 0.15));
  g.addColorStop(0.5, rgba(glow2RGB, 0.07));
  g.addColorStop(1, rgba(glow2RGB, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(W * 1.02, H * 0.86, 0, W * 1.02, H * 0.86, W * 0.5 * (1.7 - breathe * 0.7));
  g.addColorStop(0, rgba(glow2RGB, 0.15));
  g.addColorStop(0.5, rgba(accentRGB, 0.06));
  g.addColorStop(1, rgba(glow2RGB, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function render(time) {
  mx += (tmx - mx) * 0.045;
  my += (tmy - my) * 0.045;
  const px = mx * 20;
  const py = my * 14;

  ctx.clearRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter";

  drawOrbs(time);
  for (const s of STREAMS) drawStream(s, time, px, py);
  for (const l of LINES) drawLine(l, time, px, py);
  drawDrops(time, px);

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