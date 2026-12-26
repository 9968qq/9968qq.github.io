/* ===== 流星滑过动态背景 + 主题切换 ===== */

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

// 流星配色变量 —— 供 applyTheme() 和动画循环共用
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

// ═══════════════ 流星滑过动态背景（Canvas 绘制） ═══════════════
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

// —— 星空微尘 ——
const STARS = Array.from({ length: 130 }, () => ({
  xf: Math.random(),
  yf: Math.random(),
  r: Math.random() * 1.2 + 0.35,
  phase: Math.random() * Math.PI * 2,
  tw: Math.random() * 1.8 + 0.5,
  alpha: Math.random() * 0.5 + 0.22,
}));

// —— 流星 ——
const METEORS = [];
const MAX_METEORS = 10;
let spawnTimer = 0;

function spawnMeteor(prewarm) {
  // 自右上向左下斜落，角度略带随机抖动
  const angle = (Math.PI * 3) / 4 + (Math.random() - 0.5) * 0.28;
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const big = Math.random() < 0.22;
  const speed = big ? 540 + Math.random() * 260 : 580 + Math.random() * 420;
  const len = big ? 250 + Math.random() * 130 : 110 + Math.random() * 150;

  let x, y;
  if (Math.random() < 0.72) {
    // 从顶部外进入
    x = W * (0.22 + Math.random() * 1.0);
    y = -60 - Math.random() * 140;
  } else {
    // 从右侧外进入
    x = W + 40 + Math.random() * 150;
    y = Math.random() * H * 0.55;
  }
  if (prewarm) {
    // 预置：沿轨迹后退一段，让首帧画面就已有流星
    x -= dx * speed * prewarm;
    y -= dy * speed * prewarm;
  }
  return {
    x, y, dx, dy, speed, len,
    w: big ? 2.2 + Math.random() * 0.8 : 1.0 + Math.random() * 1.2,
    alpha: big ? 0.95 : 0.55 + Math.random() * 0.35,
    big,
  };
}

function updateMeteors(dt) {
  for (let i = METEORS.length - 1; i >= 0; i--) {
    const m = METEORS[i];
    m.x += m.dx * m.speed * dt;
    m.y += m.dy * m.speed * dt;
    if (m.x < -280 || m.y > H + 280) METEORS.splice(i, 1);
  }
  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    if (METEORS.length < MAX_METEORS) {
      METEORS.push(spawnMeteor(0));
      if (Math.random() < 0.3 && METEORS.length < MAX_METEORS) METEORS.push(spawnMeteor(0));
    }
    spawnTimer = 0.35 + Math.random() * 0.9;
  }
}

function drawStars(time, px, py) {
  for (const s of STARS) {
    const x = ((s.xf * W + px * 0.32) % W + W) % W;
    const y = ((s.yf * H + py * 0.32) % H + H) % H;
    const a = s.alpha * (0.55 + 0.45 * Math.sin(time * s.tw + s.phase));
    if (a <= 0.02) continue;
    if (s.r > 1.05) {
      ctx.beginPath();
      ctx.arc(x, y, s.r * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = rgba(accentRGB, a * 0.28);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(x, y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(228, 245, 255, ${a})`;
    ctx.fill();
  }
}

function drawMeteor(m, px, py) {
  const x = m.x + px * 0.55;
  const y = m.y + py * 0.55;
  const tx = x - m.dx * m.len;
  const ty = y - m.dy * m.len;

  const g = ctx.createLinearGradient(tx, ty, x, y);
  g.addColorStop(0, "rgba(255, 255, 255, 0)");
  g.addColorStop(0.50, rgba(accentRGB, m.alpha * 0.28));
  g.addColorStop(0.86, rgba(accentRGB, m.alpha * 0.85));
  g.addColorStop(1, `rgba(255, 255, 255, ${m.alpha})`);

  ctx.save();
  ctx.strokeStyle = g;
  ctx.lineWidth = m.w;
  ctx.lineCap = "round";
  ctx.shadowColor = rgba(accentRGB, 0.92);
  ctx.shadowBlur = m.big ? 22 : 12;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(x, y);
  ctx.stroke();

  // 流星头部亮点
  ctx.shadowBlur = m.big ? 26 : 14;
  ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, m.alpha + 0.04)})`;
  ctx.beginPath();
  ctx.arc(x, y, m.w * 1.35, 0, Math.PI * 2);
  ctx.fill();

  if (m.big) {
    const hg = ctx.createRadialGradient(x, y, 0, x, y, 30);
    hg.addColorStop(0, `rgba(255, 255, 255, ${m.alpha * 0.9})`);
    hg.addColorStop(0.4, rgba(accentRGB, m.alpha * 0.42));
    hg.addColorStop(1, rgba(accentRGB, 0));
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// 柔和星云光晕
function drawOrbs(time) {
  const breathe = 0.85 + 0.15 * Math.sin(time * 0.5);
  let g = ctx.createRadialGradient(W * 0.80, H * 0.12, 0, W * 0.80, H * 0.12, W * 0.40 * breathe);
  g.addColorStop(0, rgba(accentRGB, 0.13));
  g.addColorStop(0.5, rgba(glow2RGB, 0.06));
  g.addColorStop(1, rgba(glow2RGB, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(W * 0.12, H * 0.92, 0, W * 0.12, H * 0.92, W * 0.42 * (1.7 - breathe * 0.7));
  g.addColorStop(0, rgba(glow2RGB, 0.12));
  g.addColorStop(0.5, rgba(accentRGB, 0.05));
  g.addColorStop(1, rgba(glow2RGB, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

resize();

if (reduceMotion) {
  // 静态帧：画几颗星星与固定流星
  for (let i = 0; i < 6; i++) METEORS.push(spawnMeteor(0.5 + Math.random() * 2.2));
  ctx.clearRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter";
  drawOrbs(6);
  drawStars(6, 0, 0);
  for (const m of METEORS) drawMeteor(m, 0, 0);
  ctx.globalCompositeOperation = "source-over";
} else {
  // 首帧预置几条流星，避免开场空白
  for (let i = 0; i < 4; i++) METEORS.push(spawnMeteor(0.25 + Math.random() * 1.9));

  let last = performance.now();
  const start = last;
  let rafId = 0;

  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    updateMeteors(dt);

    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;
    const px = mx * 18;
    const py = my * 14;
    const time = (now - start) / 1000;

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    drawOrbs(time);
    drawStars(time, px, py);
    for (const m of METEORS) drawMeteor(m, px, py);
    ctx.globalCompositeOperation = "source-over";

    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      last = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  });
}