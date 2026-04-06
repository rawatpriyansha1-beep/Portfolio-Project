import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const ME = {
  name: "Priyansha Rawat",
  role: "Frontend Developer",
  email: "rawatpriyansha1@gmail.com",
  github: "https://github.com/rawatpriyansha1-beep",
  linkedin: "https://linkedin.com/in/priyansha-rawat-b21132233",
  location: "Hyderabad, India",
};

const WORDS = ["beautiful UIs", "React applications", "banking platforms", "scalable frontends", "pixel-perfect experiences", "high-performance apps"];

const SKILLS = [
  { name: "React.js", pct: 95, color: "#61dafb" },
  { name: "Machine Learning", pct: 85, color: "#fb923c" },
  { name: "Redux", pct: 88, color: "#a78bfa" },
  { name: "JavaScript", pct: 92, color: "#f7df1e" },
  { name: "HTML5 / CSS3", pct: 96, color: "#e34f26" },
  { name: "Material UI", pct: 85, color: "#007fff" },
  { name: "Axios / REST", pct: 88, color: "#34d399" },
  { name: "FastAPI", pct: 70, color: "#f472b6" },
  { name: "PostgreSQL", pct: 68, color: "#38bdf8" },
];

const EXP = [

  {
    proj: "First Bank of the Lake", period: "Feb 2025 – Present", color: "#a78bfa",
    desc: "High-ownership frontend lead for a US banking client. Sole React developer — owning delivery, architecture decisions, and stakeholder communication. Every feature shipped on time.",
    tags: ["React.js", "Redux", "Material UI", "Axios", "Banking Domain"]
  },
  {
    proj: "EDAS", period: "Dec 2025 - Jan 2026", color: "#fb923c",
    desc: "Document Intelligence System internal POC made for Bajaj and Tata Capital for demo purpose using Azure Blob, Document Intelligence, Azure AI Foundry and custom API. Built with React and a Python/FastAPI backend using MongoDB. Includes auto-populated Bajaj form.",
    tags: ["React.js", "Python", "FastAPI", "MongoDB", "Azure AI"]
  },
  {
    proj: "Bibliotheca", period: "Nov 2025", color: "#34d399",
    desc: "API migration & integration for a global library management platform. Built an XML→JSON transformation pipeline for the device ID API. UI testing + PostgreSQL database work.",
    tags: ["API Migration", "PostgreSQL", "XML→JSON", "UI Testing", "REST APIs"]
  },
  {
    proj: "Internal Platform", period: "July 2025 – Oct 2025", color: "#f472b6",
    desc: "Architected global Redux state, cutting redundant API calls by 25%. Optimised React renders for a 20% performance boost. Built a reusable component library used across modules.",
    tags: ["React.js", "Redux", "Performance", "Component Library"]
  },
];


const RESEARCH = [
  {
    title: "Leaf Disease Detection using KNN",
    venue: "ICTACS 2024 (IEEE)",
    desc: "Worked in a team of 4, led model development and evaluation. Used SMOTE for data balancing and classified leaves into four categories. Contributed to CNN implementation for improved accuracy.",
    link: "https://ieeexplore.ieee.org/document/10840461",
    color: "#a78bfa"
  },
  {
    title: "Automated Detection of Tomato Leaf Diseases Using CNNs",
    venue: "IEEE Publication",
    desc: "Led a team of 6; designed and trained a CNN model for tomato leaf disease detection. Handled data preprocessing, model optimization, and performance analysis.",
    link: "https://ieeexplore.ieee.org/document/10956636",
    color: "#34d399"
  }
];

const PROJECTS = [
  {
    name: "FinTrack", sub: "Personal Finance Dashboard", color: "#a78bfa",
    desc: "Real-time budget tracker with Chart.js visualizations, JWT auth, multi-currency support, expense heatmaps, and PDF export.",
    tech: ["React.js", "Redux Toolkit", "Chart.js", "FastAPI", "MongoDB"]
  },
  {
    name: "DevBoard", sub: "GitHub Analytics Platform", color: "#34d399",
    desc: "Developer analytics aggregating GitHub contributions, language breakdown, repo health. Rate-limit-aware API caching, D3 contribution heatmap.",
    tech: ["React.js", "D3.js", "GitHub API", "Axios"]
  },
  {
    name: "Doc Intelligence", sub: "Document Query System", color: "#fb923c",
    desc: "Lazy-loaded frontend for intelligent document querying. 25% faster load via code-splitting. Drag-and-drop upload, interactive analytics dashboards.",
    tech: ["React.js", "Redux", "Material UI", "MongoDB"]
  },
  {
    name: "ShopFlow", sub: "E-Commerce Platform", color: "#f472b6",
    desc: "Mobile-first e-commerce with dynamic filtering, cart, WCAG 2.1 AA accessibility, cross-browser tested, Flexbox + CSS Grid.",
    tech: ["HTML5", "CSS3", "JavaScript"]
  },
  {
    name: "SkyView", sub: "Weather Intelligence App", color: "#38bdf8",
    desc: "Async weather app with geolocation, 7-day forecast, dynamic UI, graceful error states, optimised API call batching.",
    tech: ["JavaScript", "REST API", "CSS3"]
  },
];

const WINS = [
  { n: "282", l: "Global Rank", sub: "TCS CodeVita S12", color: "#a78bfa" },
  { n: "150", l: "Top Students", sub: "Google Cloud JAMs", color: "#34d399" },
  { n: "2025", l: "Selected", sub: "McKinsey Forward", color: "#f472b6" },
  { n: "⭐", l: "Awarded", sub: "Manager Recognition", color: "#fb923c" },
];

const CERTS = [
  { name: "AWS — Certified AI Practitioner", color: "#fb923c" },
  { name: "IBM — Machine Learning with Python", color: "#38bdf8" },
  { name: "IBM — Introduction to Data Analytics", color: "#34d399" },
  { name: "HTML & CSS: Modern Web Fundamentals", color: "#a78bfa" },
];

// ─── AURORA CANVAS ───────────────────────────────────────────────────────────
function Aurora() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const gl = c.getContext("webgl", { alpha: true });
    if (!gl) return;

    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; gl.viewport(0, 0, c.width, c.height); };
    resize();
    window.addEventListener("resize", resize);

    const vert = `attribute vec2 p; void main(){gl_Position=vec4(p,0.,1.);}`;
    const frag = `
      precision mediump float;
      uniform float t; uniform vec2 res;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
      void main(){
        vec2 uv=(gl_FragCoord.xy-res*.5)/res.y;
        float n=noise(uv*2.8+t*.08)*noise(uv*1.4-t*.05);
        float n2=noise(uv*3.5+vec2(t*.06,-t*.04));
        vec3 c1=vec3(.42,.27,.98);
        vec3 c2=vec3(.96,.28,.60);
        vec3 c3=vec3(.14,.74,.6);
        vec3 col=mix(c1,c2,n)*n2+c3*(1.-n)*0.4;
        float alpha=pow(n*n2,1.6)*0.18;
        gl_FragColor=vec4(col*alpha,alpha);
      }`;

    const compile = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog); gl.useProgram(prog);

    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tU = gl.getUniformLocation(prog, "t");
    const rU = gl.getUniformLocation(prog, "res");

    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let raf, start = performance.now();
    const draw = () => {
      const elapsed = (performance.now() - start) / 1000;
      gl.uniform1f(tU, elapsed); gl.uniform2f(rU, c.width, c.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", width: "100%", height: "100%" }} />;
}

// ─── PARTICLE NET ────────────────────────────────────────────────────────────
function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d");
    let W = c.width = window.innerWidth, H = c.height = window.innerHeight;
    const onResize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
      r: Math.random() * 1.2 + .4, a: Math.random() * .4 + .1
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167,139,250,${p.a})`; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(167,139,250,${.1 * (1 - d / 130)})`; ctx.lineWidth = .5; ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={ref} style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none" }} />;
}

// ─── CUSTOM CURSOR ───────────────────────────────────────────────────────────
function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 }), smooth = useRef({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const enter = (e) => { if (e.target.closest("a,button,[data-hover]")) setHovering(true); };
    const leave = (e) => { if (e.target.closest("a,button,[data-hover]")) setHovering(false); };
    document.addEventListener("mousemove", move);
    document.addEventListener("mousedown", down);
    document.addEventListener("mouseup", up);
    document.addEventListener("mouseover", enter);
    document.addEventListener("mouseout", leave);
    let raf;
    const animate = () => {
      smooth.current.x += (pos.current.x - smooth.current.x) * 0.12;
      smooth.current.y += (pos.current.y - smooth.current.y) * 0.12;
      if (dot.current) {
        dot.current.style.left = pos.current.x + "px";
        dot.current.style.top = pos.current.y + "px";
      }
      if (ring.current) {
        ring.current.style.left = smooth.current.x + "px";
        ring.current.style.top = smooth.current.y + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { document.removeEventListener("mousemove", move); document.removeEventListener("mousedown", down); document.removeEventListener("mouseup", up); document.removeEventListener("mouseover", enter); document.removeEventListener("mouseout", leave); cancelAnimationFrame(raf); };
  }, []);

  return (<>
    <div ref={dot} style={{
      position: "fixed", zIndex: 9999, pointerEvents: "none",
      width: 6, height: 6, borderRadius: "50%", background: "#fff",
      transform: "translate(-50%,-50%)", mixBlendMode: "difference",
      transition: "transform 0.1s",
      transform: `translate(-50%,-50%) scale(${clicking ? 0.5 : 1})`
    }} />
    <div ref={ring} style={{
      position: "fixed", zIndex: 9998, pointerEvents: "none",
      width: hovering ? 48 : 28, height: hovering ? 48 : 28, borderRadius: "50%",
      border: `1.5px solid ${hovering ? "#a78bfa" : "rgba(255,255,255,0.5)"}`,
      transform: "translate(-50%,-50%)",
      transition: "width 0.3s,height 0.3s,border-color 0.3s",
      boxShadow: hovering ? "0 0 20px rgba(167,139,250,0.5)" : "none"
    }} />
  </>);
}

// ─── TYPEWRITER ───────────────────────────────────────────────────────────────
function Typewriter({ words, speed = 75, pause = 2000 }) {
  const [text, setText] = useState(""); const [wi, setWi] = useState(0); const [del, setDel] = useState(false); const [cur, setCur] = useState(true);
  useEffect(() => { const i = setInterval(() => setCur(c => !c), 500); return () => clearInterval(i); }, []);
  useEffect(() => {
    const w = words[wi]; let t;
    if (!del && text === w) { t = setTimeout(() => setDel(true), pause); }
    else if (del && text === "") { setDel(false); setWi(p => (p + 1) % words.length); }
    else t = setTimeout(() => setText(del ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1)), del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, wi, del, words, speed, pause]);
  return <span><span style={{ color: "#a78bfa" }}>{text}</span><span style={{ opacity: cur ? 1 : 0, color: "#a78bfa" }}>|</span></span>;
}

// ─── 3D TILT CARD ────────────────────────────────────────────────────────────
function TiltCard({ children, style: s, intensity = 12, ...props }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hov, setHov] = useState(false);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    setTilt({ rx: (y - .5) * -intensity, ry: (x - .5) * intensity, gx: x * 100, gy: y * 100 });
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 }); }}
      style={{ perspective: 1000, ...s }} {...props}>
      <div style={{
        transform: hov ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.02)` : "rotateX(0) rotateY(0) scale(1)",
        transition: hov ? "transform 0.1s" : "transform 0.5s cubic-bezier(0.23,1,0.32,1)",
        transformStyle: "preserve-3d", position: "relative",
        background: hov ? `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%,rgba(167,139,250,0.08),rgba(255,255,255,0.02))` : "rgba(255,255,255,0.025)",
        border: `1px solid ${hov ? "rgba(167,139,250,0.3)" : "rgba(255,255,255,0.07)"}`,
        borderRadius: 20, overflow: "hidden",
        boxShadow: hov ? "0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(167,139,250,0.2)" : "none",
        height: "100%",
      }}>
        {children}
      </div>
    </div>
  );
}

// ─── MAGNETIC BUTTON ─────────────────────────────────────────────────────────
function MagBtn({ children, href, style: s, className: cn, ...p }) {
  const ref = useRef(null); const [xy, setXY] = useState({ x: 0, y: 0 }); const [hov, setHov] = useState(false);
  const mv = (e) => { const r = ref.current.getBoundingClientRect(); setXY({ x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .3 }); };
  const lv = () => { setXY({ x: 0, y: 0 }); setHov(false); };
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 30px", borderRadius: 50,
    fontFamily: "'DM Mono',monospace", fontSize: 13, letterSpacing: "0.06em", textDecoration: "none",
    cursor: "pointer", border: "1px solid rgba(167,139,250,0.35)", color: "#a78bfa", background: "transparent",
    transform: `translate(${xy.x}px,${xy.y}px)`,
    transition: hov ? "transform 0.1s" : "transform 0.5s cubic-bezier(0.23,1,0.32,1), background 0.3s, box-shadow 0.3s",
    boxShadow: hov ? "0 0 40px rgba(167,139,250,0.25), inset 0 0 20px rgba(167,139,250,0.05)" : "none",
    background: hov ? "rgba(167,139,250,0.1)" : "transparent",
    ...s
  };
  const handlers = { ref, onMouseMove: mv, onMouseEnter: () => setHov(true), onMouseLeave: lv };
  return href
    ? <a href={href} style={base} {...handlers} {...p}>{children}</a>
    : <button style={base} {...handlers} {...p}>{children}</button>;
}

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, y = 32, once = true }) {
  const ref = useRef(null); const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); if (once) obs.disconnect(); } }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0, transform: vis ? `translateY(0)` : `translateY(${y}px)`,
      transition: `opacity 0.85s cubic-bezier(0.23,1,0.32,1) ${delay}s,transform 0.85s cubic-bezier(0.23,1,0.32,1) ${delay}s`
    }}>
      {children}
    </div>
  );
}

// ─── SKILL BAR ────────────────────────────────────────────────────────────────
function SkillBar({ name, pct, color, delay = 0 }) {
  const ref = useRef(null); const [go, setGo] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setGo(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current); return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 12, color: "#c8c4e0" }}>{name}</span>
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color }}>{pct}%</span>
      </div>
      <div style={{ height: 5, background: "rgba(255,255,255,0.05)", borderRadius: 3, overflow: "hidden", position: "relative" }}>
        <div style={{
          position: "absolute", top: 0, left: 0, height: "100%", borderRadius: 3,
          background: `linear-gradient(90deg,${color}60,${color})`,
          width: go ? `${pct}%` : "0%",
          transition: `width 1.4s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
          boxShadow: go ? `0 0 12px ${color}, 0 0 4px ${color}` : "none",
        }} />
        {go && <div style={{
          position: "absolute", top: 0, right: `${100 - pct}%`, width: 2, height: "100%",
          background: color, filter: "blur(2px)",
          transition: `right 1.4s cubic-bezier(0.23,1,0.32,1) ${delay}s`
        }} />}
      </div>
    </div>
  );
}

// ─── PILL ─────────────────────────────────────────────────────────────────────
function Pill({ label, color }) {
  return <span style={{
    display: "inline-block", fontSize: 11, fontFamily: "'DM Mono',monospace",
    padding: "3px 11px", borderRadius: 20, background: color + "18", border: `1px solid ${color}45`,
    color, margin: "3px 3px 3px 0", letterSpacing: "0.03em"
  }}>{label}</span>;
}

// ─── NAV DOT ─────────────────────────────────────────────────────────────────
const SECS = ["About", "Experience", "Projects", "Skills", "Education", "Research"];
function NavDot({ label, active, onClick }) {
  return (
    <button data-hover onClick={onClick} style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, padding: "7px 0" }}>
      <span style={{
        width: active ? 36 : 10, height: active ? 2 : 2, borderRadius: 2, display: "block",
        background: active ? "#a78bfa" : "rgba(255,255,255,0.14)", transition: "all 0.4s cubic-bezier(0.23,1,0.32,1)",
        boxShadow: active ? "0 0 10px #a78bfa80" : "none"
      }} />
      <span style={{
        fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: "0.12em",
        color: active ? "#a78bfa" : "rgba(255,255,255,0.18)", transition: "color 0.3s", textTransform: "uppercase",
        fontWeight: active ? 500 : 400
      }}>{label}</span>
    </button>
  );
}

// ─── COUNTER ANIMATION ────────────────────────────────────────────────────────
function CountUp({ target, suffix = "", duration = 2000 }) {
  const [val, setVal] = useState(0); const ref = useRef(null); const started = useRef(false);
  useEffect(() => {
    const num = parseInt(target); if (isNaN(num)) { setVal(target); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 4);
          setVal(Math.floor(ease * num));
          if (p < 1) requestAnimationFrame(tick);
          else setVal(num);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{typeof val === "number" ? val + suffix : val}</span>;
}

// ─── NOISE OVERLAY ────────────────────────────────────────────────────────────
function Noise() {
  return <div style={{
    position: "fixed", inset: 0, zIndex: 3, pointerEvents: "none", opacity: 0.035,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    backgroundSize: "256px 256px"
  }} />;
}

// ─── FLOATING TAGS (HERO DECORATION) ─────────────────────────────────────────
function FloatingTag({ label, color, style: s }) {
  return <div style={{
    position: "absolute", fontFamily: "'DM Mono',monospace", fontSize: 11,
    padding: "6px 14px", borderRadius: 50, background: color + "15", border: `1px solid ${color}35`,
    color, letterSpacing: "0.06em", pointerEvents: "none", userSelect: "none", whiteSpace: "nowrap",
    animation: "floatTag 5s ease-in-out infinite", ...s
  }}>{label}</div>;
}

// ─── SECTION HEADER ───────────────────────────────────────────────────────────
function SH({ n, title }) {
  return (
    <Reveal>
      <div style={{ marginBottom: "3rem" }}>
        <span style={{
          fontFamily: "'DM Mono',monospace", fontSize: 11, letterSpacing: "0.2em",
          color: "rgba(167,139,250,0.6)", textTransform: "uppercase", display: "block", marginBottom: 8
        }}>{n} /</span>
        <h2 style={{
          fontFamily: "'Unbounded',sans-serif", fontWeight: 900,
          fontSize: "clamp(1.6rem, 8vw, 3.2rem)", letterSpacing: "-0.03em",
          background: "linear-gradient(135deg,#f0eeff 30%,rgba(167,139,250,0.6))",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          margin: 0, lineHeight: 1.05
        }}>{title}</h2>
      </div>
    </Reveal>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState("Hero");
  const refs = useRef({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { const t = setTimeout(() => setLoaded(true), 120); return () => clearTimeout(t); }, []);
  useEffect(() => { const h = (e) => setMouse({ x: e.clientX, y: e.clientY }); window.addEventListener("mousemove", h); return () => window.removeEventListener("mousemove", h); }, []);
  useEffect(() => {
    const obs = SECS.map(s => {
      const el = refs.current[s]; if (!el) return null;
      const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(s); }, { threshold: 0.2 });
      o.observe(el); return o;
    });
    return () => obs.forEach(o => o?.disconnect());
  }, []);

  const go = (s) => refs.current[s]?.scrollIntoView({ behavior: "smooth" });

  return (<>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Unbounded:wght@300;400;700;900&family=Inter:ital,wght@0,300;0,400;0,500;1,300&display=swap');
      html,body{margin:0;padding:0;background:#030309;color:#e2e0ea;font-family:'Inter',sans-serif;scroll-behavior:smooth;scroll-padding-top:85px;overflow-x:hidden;cursor:none;}
      *{box-sizing:border-box;}
      a,button{cursor:none;}
      ::selection{background:#a78bfa40;color:#fff;}
      ::-webkit-scrollbar{width:3px;}
      ::-webkit-scrollbar-thumb{background:linear-gradient(#a78bfa,#f472b6,#38bdf8);border-radius:3px;}

      .grad{background:linear-gradient(135deg,#a78bfa 0%,#f472b6 45%,#38bdf8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
      .grad2{background:linear-gradient(135deg,#f0eeff,rgba(167,139,250,0.5));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}

      .glass{background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:20px;transition:all 0.4s cubic-bezier(0.23,1,0.32,1);}
      .glass:hover{background:rgba(255,255,255,0.05);border-color:rgba(167,139,250,0.25);}

      .exp-card{border-left:2px solid;padding:2rem 2rem 2rem 2.25rem;border-radius:0 18px 18px 0;
        background:rgba(255,255,255,0.02);transition:all 0.4s cubic-bezier(0.23,1,0.32,1);margin-bottom:16px;position:relative;overflow:hidden;}
      .exp-card::after{content:'';position:absolute;inset:0;opacity:0;transition:opacity 0.4s;
        background:linear-gradient(135deg,rgba(167,139,250,0.05),transparent 60%);}
      .exp-card:hover::after{opacity:1;}
      .exp-card:hover{background:rgba(255,255,255,0.04);transform:translateX(6px);
        box-shadow:-4px 0 30px rgba(167,139,250,0.1);}

      .stat-card{flex:1;min-width:140px;padding:2rem 1.5rem;border-radius:18px;text-align:center;
        background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);
        transition:all 0.4s cubic-bezier(0.23,1,0.32,1);position:relative;overflow:hidden;}
      .stat-card::before{content:'';position:absolute;inset:0;opacity:0;transition:opacity 0.4s;
        background:radial-gradient(circle at 50% 0%,rgba(167,139,250,0.12),transparent 70%);}
      .stat-card:hover::before{opacity:1;}
      .stat-card:hover{transform:translateY(-8px);border-color:rgba(167,139,250,0.3);
        box-shadow:0 30px 60px rgba(0,0,0,0.4),0 0 0 1px rgba(167,139,250,0.2);}

      
      @keyframes floatTag{0%,100%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-14px) rotate(var(--r,0deg))}}
      @keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
      @keyframes spinRing{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
      @keyframes breathe{0%,100%{opacity:.06;transform:scale(1)}50%{opacity:.12;transform:scale(1.05)}}
      @keyframes pulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.3)}}
      @keyframes shimmerLine{0%{background-position:200%}100%{background-position:-200%}}

      .ld-a{animation:fadeUp 1s cubic-bezier(0.23,1,0.32,1) .05s both;}
      .ld-b{animation:fadeUp 1s cubic-bezier(0.23,1,0.32,1) .2s both;}
      .ld-c{animation:fadeUp 1s cubic-bezier(0.23,1,0.32,1) .38s both;}
      .ld-d{animation:fadeUp 1s cubic-bezier(0.23,1,0.32,1) .55s both;}
      .ld-e{animation:fadeUp 1s cubic-bezier(0.23,1,0.32,1) .72s both;}

      .shimmer-line{
        background:linear-gradient(90deg,transparent,rgba(167,139,250,0.6),transparent);
        background-size:200% 100%;
        animation:shimmerLine 2.5s linear infinite;
      }

      .cert-row{display:flex;align-items:flex-start;gap:12px;padding:14px 0;border-bottom:1px solid rgba(255,255,255,0.05);transition:all 0.25s;}
      .cert-row:last-child{border-bottom:none;}
      .cert-row:hover{padding-left:8px;}

      .project-num{font-family:'Unbounded',monospace;font-weight:900;font-size:4rem;
        line-height:1;position:absolute;right:1.5rem;top:1rem;
        opacity:0.06;transition:opacity 0.4s,transform 0.4s;pointer-events:none;}

      @media(max-width:640px){.two-col{grid-template-columns:1fr!important;}}
      .main-content { padding: 80px 2.5rem 0 2.5rem; }
      @media(max-width: 768px) {
        .main-content { padding: 80px 1.25rem 0 1.25rem; }
        .exp-card { padding: 1.5rem 1.25rem 1.5rem 1.25rem; }
        nav { justify-content: flex-start !important; }
        nav::-webkit-scrollbar { display: none; }
        .project-num { font-size: 2.5rem; right: 1rem; top: 1rem; }
        .stat-card { padding: 1.25rem 1rem; }
      }
      @media(max-width: 400px) {
        .main-content { padding: 80px 1rem 0 1rem; }
      }
    `}</style>

    <Aurora />
    <Particles />
    <Noise />
    <Cursor />

    {/* Breathing orbs */}
    <div style={{
      position: "fixed", top: "-10vh", right: "-10vw", width: "55vw", height: "55vw",
      maxWidth: 750, maxHeight: 750, borderRadius: "50%", pointerEvents: "none", zIndex: 2,
      background: "radial-gradient(circle,rgba(167,139,250,0.07) 0%,transparent 65%)",
      animation: "breathe 8s ease-in-out infinite"
    }} />
    <div style={{
      position: "fixed", bottom: "-15vh", left: "-10vw", width: "50vw", height: "50vw",
      maxWidth: 700, maxHeight: 700, borderRadius: "50%", pointerEvents: "none", zIndex: 2,
      background: "radial-gradient(circle,rgba(56,189,248,0.05) 0%,transparent 65%)",
      animation: "breathe 10s ease-in-out infinite 2s"
    }} />

    {/* Spinning rings */}
    {[{ s: 320, d: 22, c: "#a78bfa20", dot: "#a78bfa", sp: "30s" }, { s: 240, d: 16, c: "#f472b615", dot: "#f472b6", sp: "20s", rev: true }].map((r, i) => (
      <div key={i} style={{
        position: "fixed", top: "6vh", right: "4vw", width: r.s, height: r.s, borderRadius: "50%",
        border: `1px solid ${r.c}`, animation: `spinRing ${r.sp} linear infinite${r.rev ? " reverse" : ""}`,
        pointerEvents: "none", zIndex: 2
      }}>
        <div style={{
          position: "absolute", top: r.d / 2, right: r.d / 2, width: r.d / 2, height: r.d / 2,
          borderRadius: "50%", background: r.dot, boxShadow: `0 0 12px ${r.dot}`
        }} />
      </div>
    ))}

    {/* Mouse glow */}
    <div style={{
      position: "fixed", left: mouse.x - 400, top: mouse.y - 400, width: 800, height: 800, borderRadius: "50%",
      background: "radial-gradient(circle,rgba(167,139,250,0.06) 0%,transparent 55%)",
      pointerEvents: "none", zIndex: 2, transition: "left 0.06s linear,top 0.06s linear"
    }} />


    {/* Top Nav */}
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, height: 65,
      background: "rgba(3,3,9,0.7)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      display: "flex", alignItems: "center", justifyContent: "center", gap: 8, zIndex: 200, padding: "0 15px", overflowX: "auto", overflowY: "hidden", whiteSpace: "nowrap"
    }}>
      {SECS.map(s => (
        <button key={s} data-hover onClick={() => go(s)} style={{
          all: "unset", cursor: "pointer", fontFamily: "'DM Mono',monospace", fontSize: 14, letterSpacing: "0.1em",
          textTransform: "uppercase", padding: "10px 10px", borderRadius: 20,
          color: active === s ? "#a78bfa" : "rgba(255,255,255,0.4)",
          background: active === s ? "rgba(167,139,250,0.1)" : "transparent",
          transition: "all 0.3s", fontWeight: active === s ? 500 : 400
        }}>
          {s}
        </button>
      ))}
    </nav>

    <main className="main-content" style={{ maxWidth: 960, margin: "0 auto", position: "relative", zIndex: 10 }}>

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section ref={el => refs.current["About"] = el}
        style={{
          minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
          paddingTop: 80, paddingBottom: 60, position: "relative"
        }}>

        {/* Floating decorator tags */}
        <FloatingTag label="React.js" color="#61dafb" style={{ top: "12%", right: "2%", "--r": "-6deg", animationDelay: "0s" }} />
        <FloatingTag label="Redux" color="#a78bfa" style={{ top: "40%", right: "10%", "--r": "4deg", animationDelay: "1.2s" }} />
        <FloatingTag label="Material UI" color="#007fff" style={{ top: "27%", right: "-4%", "--r": "-3deg", animationDelay: "0.6s" }} />
        <FloatingTag label="FastAPI" color="#34d399" style={{ top: "52%", right: "3%", "--r": "5deg", animationDelay: "2s" }} />

        {/* Status */}
        <div className={loaded ? "ld-a" : ""} style={{ marginBottom: "2rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 20px", borderRadius: 50,
            background: "rgba(52,211,153,0.07)", border: "1px solid rgba(52,211,153,0.22)", width: "fit-content"
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#34d399", display: "inline-block", animation: "pulse 2s infinite" }} />
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: "#34d399", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Open to opportunities
            </span>
          </div>
        </div>

        {/* Name */}
        <div className={loaded ? "ld-b" : ""}>
          <h1 style={{
            fontFamily: "'Unbounded',sans-serif", fontWeight: 900, margin: 0,
            fontSize: "clamp(2.2rem, 14vw, 9rem)", lineHeight: .9, letterSpacing: "-0.045em"
          }}>
            <span className="grad" style={{ display: "block" }}>Priyansha</span>
            <span style={{ color: "#f0eeff", display: "block", marginTop: 8 }}>Rawat</span>
          </h1>
        </div>

        {/* Shimmer divider */}
        <div className={loaded ? "ld-c" : ""} style={{ marginTop: "2rem", marginBottom: "2rem" }}>
          <div style={{ height: 1, width: 300, borderRadius: 1 }} className="shimmer-line" />
        </div>

        {/* Typewriter */}
        <div className={loaded ? "ld-c" : ""} style={{ marginBottom: "1.75rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 14,
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 50, padding: "11px 24px", width: "fit-content"
          }}>
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 13, color: "rgba(120,116,148,1)" }}>Building</span>
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 14 }}><Typewriter words={WORDS} /></span>
          </div>
        </div>

        <p className={loaded ? "ld-d" : ""} style={{
          maxWidth: 500, fontSize: "1rem",
          color: "rgba(110,106,140,1)", lineHeight: 1.9, marginBottom: "2.75rem", fontWeight: 300,
          fontStyle: "italic"
        }}>
          Frontend Developer at <span style={{ color: "rgba(167,139,250,0.8)", fontStyle: "normal" }}>Kaara Info Systems</span> — shipping
          production React apps for global banking and library clients. Obsessed with
          performance, clean code, and pixel-perfect UIs.
        </p>

        <div className={loaded ? "ld-d" : ""} style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: "5rem" }}>
          {[{ l: "✉ Email me", h: `mailto:${ME.email}` }, { l: "⌥ GitHub", h: ME.github }, { l: "in LinkedIn", h: ME.linkedin }].map(({ l, h }) => (
            <MagBtn key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{l}</MagBtn>
          ))}
        </div>

        {/* Stats */}
        <div className={loaded ? "ld-e" : ""} style={{
          display: "flex", gap: 14, flexWrap: "wrap",
          borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "2.75rem"
        }}>
          {[["1+", "Years Experience"], ["5+", "Projects Shipped"], ["2", "Clients Served"], ["282", "TCS Global Rank"]].map(([n, l]) => (
            <div key={l} className="stat-card">
              <div style={{
                fontFamily: "'Unbounded',sans-serif", fontWeight: 900, fontSize: "2.1rem", lineHeight: 1, marginBottom: 10,
                background: "linear-gradient(135deg,#a78bfa,#f472b6)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
              }}>
                <CountUp target={n} />
              </div>
              <div style={{
                fontFamily: "'DM Mono',monospace", fontSize: 10, color: "rgba(70,68,95,1)",
                letterSpacing: "0.12em", textTransform: "uppercase"
              }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ EXPERIENCE ════════════════════════════════════════════════════════ */}
      <section ref={el => refs.current["Experience"] = el} style={{ paddingTop: "7rem", marginBottom: "7rem" }}>
        <SH n="02" title="Experience" />

        <Reveal delay={0.05}>
          <div style={{
            display: "flex", alignItems: "center", gap: 16, marginBottom: "2rem",
            padding: "1.5rem 2rem", borderRadius: 16,
            background: "linear-gradient(135deg,rgba(167,139,250,0.07),rgba(244,114,182,0.03))",
            border: "1px solid rgba(167,139,250,0.18)"
          }}>
            <div style={{
              width: 46, height: 46, borderRadius: 14, flexShrink: 0,
              background: "linear-gradient(135deg,rgba(167,139,250,0.3),rgba(244,114,182,0.2))",
              border: "1px solid rgba(167,139,250,0.4)", display: "flex", alignItems: "center",
              justifyContent: "center", fontFamily: "'Unbounded',sans-serif", fontWeight: 900,
              fontSize: 16, color: "#a78bfa"
            }}>K</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Unbounded',sans-serif", fontWeight: 700, fontSize: "1rem", color: "#f0eeff" }}>
                Kaara Info Systems Pvt. Ltd.
              </div>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 12, color: "rgba(150,140,200,0.7)", marginTop: 4 }}>
                Trainee Technology Consultant · July 2025 – Present · Hyderabad, IN
              </div>
            </div>
            <div style={{
              fontFamily: "'DM Mono',monospace", fontSize: 11, color: "#34d399",
              background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)",
              borderRadius: 20, padding: "4px 12px", flexShrink: 0
            }}>Active</div>
          </div>
        </Reveal>

        {EXP.map((e, i) => (
          <Reveal key={i} delay={i * 0.1 + 0.1}>
            <div className="exp-card" style={{ borderColor: e.color + "80" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
                <span style={{ fontFamily: "'Unbounded',sans-serif", fontWeight: 700, fontSize: "0.93rem", color: e.color }}>{e.proj}</span>
                <span style={{
                  fontFamily: "'DM Mono',monospace", fontSize: 11, color: "rgba(80,78,108,1)",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 20, padding: "3px 12px"
                }}>{e.period}</span>
              </div>
              <p style={{ fontSize: "0.9rem", color: "rgba(130,126,162,1)", lineHeight: 1.85, marginBottom: 18 }}>{e.desc}</p>
              <div>{e.tags.map(t => <Pill key={t} label={t} color={e.color} />)}</div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* ══ PROJECTS ══════════════════════════════════════════════════════════ */}
      <section ref={el => refs.current["Projects"] = el} style={{ marginBottom: "7rem" }}>
        <SH n="03" title="Projects" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(380px,1fr))", gap: 20 }}>
          {PROJECTS.map((p, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <TiltCard style={{ height: "100%" }} intensity={10}>
                <div style={{ padding: "2.25rem", height: "100%", display: "flex", flexDirection: "column" }}>
                  {/* Large ghost number */}
                  <div className="project-num" style={{ color: p.color }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{
                    height: 3, borderRadius: 2, background: `linear-gradient(90deg,${p.color},${p.color}40)`,
                    width: 52, marginBottom: "1.75rem", boxShadow: `0 0 16px ${p.color}80`
                  }} />
                  <div style={{
                    fontFamily: "'DM Mono',monospace", fontSize: 10, color: "rgba(80,78,108,1)",
                    letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10
                  }}>{String(i + 1).padStart(2, "0")}</div>
                  <h3 style={{
                    fontFamily: "'Unbounded',sans-serif", fontWeight: 700, fontSize: "1.2rem",
                    color: p.color, marginBottom: 5, letterSpacing: "-0.015em"
                  }}>{p.name}</h3>
                  <div style={{ fontSize: 13, color: "rgba(100,98,130,1)", marginBottom: 16, fontStyle: "italic" }}>{p.sub}</div>
                  <p style={{ fontSize: "0.875rem", color: "rgba(128,124,160,1)", lineHeight: 1.8, marginBottom: 24, flex: 1 }}>{p.desc}</p>
                  <div>{p.tech.map(t => <Pill key={t} label={t} color={p.color} />)}</div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══ SKILLS ════════════════════════════════════════════════════════════ */}
      <section ref={el => refs.current["Skills"] = el} style={{ marginBottom: "7rem" }}>
        <SH n="04" title="Skills & Stack" />
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div>
            <div style={{
              fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: "0.16em",
              color: "rgba(80,78,108,1)", textTransform: "uppercase", marginBottom: 28
            }}>Proficiency</div>
            {SKILLS.map((s, i) => <SkillBar key={s.name} {...s} delay={i * 0.06} />)}
          </div>
          <div>
            <div style={{
              fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: "0.16em",
              color: "rgba(80,78,108,1)", textTransform: "uppercase", marginBottom: 28
            }}>Technologies</div>
            {[
              { cat: "AI & ML", color: "#fb923c", items: ["Machine Learning Algo", "KNN", "CNN", "Data Balancing", "Azure AI"] },
              { cat: "Frontend", color: "#a78bfa", items: ["React.js", "Redux", "React Hooks", "JavaScript", "HTML5", "CSS3", "Axios", "Material UI"] },
              { cat: "Backend & DB", color: "#34d399", items: ["FastAPI", "MongoDB", "PostgreSQL", "SQL"] },
              { cat: "Tools", color: "#38bdf8", items: ["Git", "GitHub", "Postman", "Azure DevOps", "VS Code"] },
              { cat: "Concepts", color: "#f472b6", items: ["REST APIs", "State Management", "Performance", "OOP", "Component Architecture"] },
            ].map(({ cat, color, items }) => (
              <div key={cat} style={{ marginBottom: 22 }}>
                <div style={{
                  fontFamily: "'DM Mono',monospace", fontSize: 10, color,
                  letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10,
                  display: "flex", alignItems: "center", gap: 8
                }}>
                  <span style={{ width: 4, height: 4, borderRadius: "50%", background: color, display: "inline-block", boxShadow: `0 0 6px ${color}` }} />
                  {cat}
                </div>
                <div>{items.map(s => <Pill key={s} label={s} color={color} />)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ EDUCATION ═════════════════════════════════════════════════════════ */}
      <section ref={el => refs.current["Education"] = el} style={{ marginBottom: "3rem" }}>
        <SH n="05" title="Education & Wins" />

        {/* Bento grid */}
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 18, marginBottom: 18 }}>
          <Reveal>
            <TiltCard intensity={6} style={{ height: "100%" }}>
              <div style={{ padding: "2.5rem" }}>
                <span style={{
                  fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: "0.18em",
                  color: "#a78bfa", textTransform: "uppercase", display: "block", marginBottom: 24
                }}>Education</span>
                <div style={{
                  fontFamily: "'Unbounded',sans-serif", fontWeight: 900, fontSize: "1.3rem",
                  color: "#f0eeff", lineHeight: 1.25, marginBottom: 10
                }}>
                  BTech in<br />Computer Science
                </div>
                <div style={{ fontSize: 14, color: "rgba(120,116,152,1)", marginBottom: 24, fontStyle: "italic" }}>
                  Graphic Era Hill University
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: "rgba(80,78,108,1)" }}>2021 – 2025</span>
                  <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(80,78,108,0.5)", display: "inline-block" }} />
                  <span style={{
                    fontFamily: "'DM Mono',monospace", fontSize: 12, color: "#34d399",
                    background: "rgba(52,211,153,0.09)", border: "1px solid rgba(52,211,153,0.25)",
                    borderRadius: 20, padding: "4px 14px"
                  }}>CGPA 7.77</span>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.1}>
            <TiltCard intensity={6} style={{ height: "100%" }}>
              <div style={{ padding: "2.5rem" }}>
                <span style={{
                  fontFamily: "'DM Mono',monospace", fontSize: 10, letterSpacing: "0.18em",
                  color: "#38bdf8", textTransform: "uppercase", display: "block", marginBottom: 22
                }}>Certifications</span>
                {CERTS.map((c, i) => (
                  <div key={i} className="cert-row">
                    <span style={{
                      width: 7, height: 7, borderRadius: "50%", background: c.color, flexShrink: 0,
                      marginTop: 4, boxShadow: `0 0 8px ${c.color}`
                    }} />
                    <span style={{ fontSize: 13, color: "rgba(128,124,160,1)", lineHeight: 1.55 }}>{c.name}</span>
                  </div>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Achievement cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {WINS.map((w, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <TiltCard intensity={8}>
                <div style={{
                  padding: "2rem 1.25rem", textAlign: "center",
                  background: `linear-gradient(135deg,${w.color}09,transparent)`
                }}>
                  <div style={{
                    fontFamily: "'Unbounded',sans-serif", fontWeight: 900,
                    fontSize: "clamp(1.8rem,4vw,2.4rem)", lineHeight: 1,
                    background: `linear-gradient(135deg,${w.color},${w.color}80)`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    marginBottom: 10, filter: `drop-shadow(0 0 12px ${w.color}60)`,
                  }}>
                    <CountUp target={w.n} />
                  </div>
                  <div style={{
                    fontFamily: "'Unbounded',sans-serif", fontWeight: 700, fontSize: "0.65rem",
                    color: "#f0eeff", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 5
                  }}>{w.l}</div>
                  <div style={{
                    fontFamily: "'DM Mono',monospace", fontSize: 10,
                    color: "rgba(80,78,108,1)", lineHeight: 1.5
                  }}>{w.sub}</div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      
      {/* ══ RESEARCH ══════════════════════════════════════════════════════════ */}
      <section ref={el => refs.current["Research"] = el} style={{ marginBottom: "7rem" }}>
        <SH n="06" title="Research Work" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(350px,1fr))", gap: 20 }}>
          {RESEARCH.map((r, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <TiltCard intensity={8} style={{ height: "100%" }}>
                <div style={{ padding: "2.25rem", height: "100%", display: "flex", flexDirection: "column" }}>
                  <div style={{
                    height: 3, borderRadius: 2, background: `linear-gradient(90deg,${r.color},${r.color}40)`,
                    width: 52, marginBottom: "1.5rem", boxShadow: `0 0 16px ${r.color}80`
                  }} />
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: "rgba(80,78,108,1)", textTransform: "uppercase", marginBottom: 12 }}>
                    {r.venue}
                  </div>
                  <h3 style={{ fontFamily: "'Unbounded',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: r.color, marginBottom: 14, lineHeight: 1.4 }}>
                    {r.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "rgba(128,124,160,1)", lineHeight: 1.8, marginBottom: 24, flex: 1 }}>
                    {r.desc}
                  </p>
                  <MagBtn href={r.link} target="_blank" rel="noreferrer" style={{ width: "fit-content", padding: "10px 24px", fontSize: 12, borderColor: r.color+"50" }}>
                    View IEEE Paper ↗
                  </MagBtn>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

{/* ══ FOOTER CTA ════════════════════════════════════════════════════════ */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        paddingTop: "6rem", paddingBottom: "7rem", textAlign: "center", position: "relative", overflow: "hidden"
      }}>

        {/* Ghost bg text */}
        <div style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden", pointerEvents: "none", userSelect: "none"
        }}>
          <span style={{
            fontFamily: "'Unbounded',sans-serif", fontWeight: 900,
            fontSize: "clamp(5rem,20vw,16rem)", letterSpacing: "-0.05em", lineHeight: 1, whiteSpace: "nowrap",
            background: "linear-gradient(135deg,rgba(167,139,250,0.04),rgba(244,114,182,0.03))",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>
            HIRE ME
          </span>
        </div>

        <Reveal>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              fontFamily: "'DM Mono',monospace", fontSize: 11, color: "rgba(60,58,88,1)",
              letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.5rem"
            }}>
              Let's build something exceptional
            </div>
            <h2 style={{
              fontFamily: "'Unbounded',sans-serif", fontWeight: 900,
              fontSize: "clamp(1.8rem, 10vw, 5.5rem)", letterSpacing: "-0.04em", lineHeight: 1, marginBottom: "3rem"
            }}>
              <span className="grad">Open to</span><br />
              <span style={{ color: "#f0eeff" }}>Opportunities.</span>
            </h2>

            <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", marginBottom: "4rem" }}>
              <MagBtn href={`mailto:${ME.email}`}
                style={{
                  fontSize: 14, padding: "16px 38px",
                  background: "linear-gradient(135deg,rgba(167,139,250,0.12),rgba(244,114,182,0.07))",
                  border: "1px solid rgba(167,139,250,0.45)",
                  boxShadow: "0 0 40px rgba(167,139,250,0.15)"
                }}>
                Get in touch ↗
              </MagBtn>
              <MagBtn href={ME.github} target="_blank" rel="noreferrer">View GitHub</MagBtn>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap", marginBottom: "3rem" }}>
              {[ME.email, ME.location, "Available Now"].map((t, i) => (
                <span key={i} style={{
                  fontFamily: "'DM Mono',monospace", fontSize: 12,
                  color: "rgba(80,78,108,1)", letterSpacing: "0.06em"
                }}>{t}</span>
              ))}
            </div>

            <div style={{ height: 1, width: 200, margin: "0 auto 2.5rem", borderRadius: 1 }} className="shimmer-line" />

            <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: "rgba(40,38,68,1)", letterSpacing: "0.08em" }}>
              © 2025 Priyansha Rawat · Crafted with React
            </div>
          </div>
        </Reveal>
      </footer>
    </main>
  </>);
}
