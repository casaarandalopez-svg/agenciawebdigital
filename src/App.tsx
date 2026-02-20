import { useState, useEffect, useRef } from "react";

// ─── PROYECTOS ────────────────────────────────────────────────────────────────
// Para añadir uno nuevo: copia un objeto y cambia los datos.
// imgUrl: pon la URL de la imagen real cuando la tengas.
const projects = [
  {
    id: "01",
    name: "Gomez Garage",
    tag: "Identidad · Taller · Zaragoza",
    description:
      "Logo y branding para taller de coches en Zaragoza. Identidad visual completa: señalética, logotipo horizontal y versiones reducidas.",
    href: "#",
    // 👇 Sustituye esta URL por la imagen del logo cuando la tengas
    imgUrl: "https://placehold.co/600x300/1a1a1a/e81c1c?text=Gomez+Garage",
    color: "#e81c1c",
    bg: "#0f0505",
    emoji: null,
    status: "active",
  },
  {
    id: "02",
    name: "Pádel Plaza Zaragoza",
    tag: "Identidad · Deporte · Zaragoza",
    description:
      "Logotipo para club de pádel en Zaragoza. Diseño limpio, deportivo y reconocible.",
    href: "#",
    // 👇 Sustituye esta URL por la imagen del logo cuando la tengas
    imgUrl: "https://placehold.co/600x300/050f0a/22c55e?text=Pádel+Plaza",
    color: "#22c55e",
    bg: "#050f0a",
    emoji: null,
    status: "active",
  },
  {
    id: "03",
    name: "El Último Plan B",
    tag: "Web · Música · Desde 2011",
    description:
      "Canal y plataforma musical activa desde 2011. Música, vídeos y proyectos sonoros en YouTube.",
    href: "https://www.youtube.com/user/ElultimoplanB",
    imgUrl: null,
    color: "#a855f7",
    bg: "#07050f",
    emoji: "🎵",
    status: "active",
  },
  {
    id: "04",
    name: "Patrimonio Digital Pedrola",
    tag: "Cultural · Archivo · Pedrola",
    description:
      "Proyecto de documentación y difusión del patrimonio histórico y cultural de Pedrola en formato digital.",
    href: "https://patrimoniodigitalpedrola.blogspot.com/",
    imgUrl: null,
    color: "#f59e0b",
    bg: "#0a0800",
    emoji: "🏛️",
    status: "active",
  },
  {
    id: "05",
    name: "Museo 3D de Pedrola",
    tag: "Cultural · 3D · Interactivo",
    description:
      "Experiencia inmersiva que lleva el patrimonio histórico de Pedrola al espacio digital. Recorre sus salas desde cualquier parte del mundo.",
    href: "#",
    imgUrl: null,
    color: "#e8a01c",
    bg: "#0d0800",
    emoji: "🏺",
    status: "active",
  },
  {
    id: "06",
    name: "Museo del Rap 2000–2020",
    tag: "Cultura · Archivo · Música",
    description:
      "Dos décadas de rap español en una sola plataforma interactiva. Historia, letras, contexto social y sonido.",
    href: "#",
    imgUrl: null,
    color: "#e81c1c",
    bg: "#0a0000",
    emoji: "🎤",
    status: "archive",
  },
  {
    id: "07",
    name: "ConectaUSB",
    tag: "E-commerce · 2015–2016",
    description:
      "Tienda online de pendrives con figuras de acción de películas. Diseño, producto y venta digital.",
    href: "#",
    imgUrl: null,
    color: "#3b82f6",
    bg: "#02050f",
    emoji: "🎬",
    status: "archive",
  },
  {
    id: "08",
    name: "Mansión del Coleccionismo",
    tag: "Coleccionismo · 2020",
    description:
      "Proyecto digital dedicado al mundo del coleccionismo. Catálogo, comunidad y contenido especializado.",
    href: "#",
    imgUrl: null,
    color: "#c084fc",
    bg: "#07020f",
    emoji: "🏠",
    status: "archive",
  },
];

// ─── CURSOR ───────────────────────────────────────────────────────────────────
function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", move);
    const tick = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      if (dot.current)
        dot.current.style.transform = `translate(${pos.current.x - 4}px, ${
          pos.current.y - 4
        }px)`;
      if (ring.current)
        ring.current.style.transform = `translate(${
          ringPos.current.x - 20
        }px, ${ringPos.current.y - 20}px)`;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          background: "#e81c1c",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          willChange: "transform",
        }}
      />
      <div
        ref={ring}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          border: "1px solid rgba(232,28,28,0.4)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          willChange: "transform",
        }}
      />
    </>
  );
}

// ─── GLITCH ───────────────────────────────────────────────────────────────────
function GlitchText({ children }) {
  const [glitching, setGlitching] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 400);
    }, 4000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      {glitching && (
        <>
          <span
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              color: "#e81c1c",
              clipPath: "inset(30% 0 50% 0)",
              transform: "translateX(-3px)",
              pointerEvents: "none",
            }}
          >
            {children}
          </span>
          <span
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              color: "#00cfff",
              clipPath: "inset(60% 0 20% 0)",
              transform: "translateX(3px)",
              pointerEvents: "none",
            }}
          >
            {children}
          </span>
        </>
      )}
    </span>
  );
}

// ─── TARJETA 3D ───────────────────────────────────────────────────────────────
function Card3D({ p, index }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const onMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    setRot({ x, y });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setRot({ x: 0, y: 0 });
        setHovered(false);
      }}
      style={{
        perspective: "900px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(60px)",
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${
          index * 0.1
        }s`,
      }}
    >
      <a
        href={p.href}
        target={p.href !== "#" ? "_blank" : "_self"}
        rel="noopener noreferrer"
        style={{
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          background: p.bg,
          border: `1px solid ${hovered ? p.color : "rgba(255,255,255,0.06)"}`,
          borderRadius: "4px",
          overflow: "hidden",
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg) scale(${
            hovered ? 1.02 : 1
          })`,
          transition: hovered
            ? "transform 0.08s ease, border-color 0.2s ease, box-shadow 0.2s ease"
            : "transform 0.5s ease, border-color 0.2s ease, box-shadow 0.2s ease",
          boxShadow: hovered
            ? `0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px ${p.color}22, inset 0 1px 0 rgba(255,255,255,0.05)`
            : "0 4px 20px rgba(0,0,0,0.3)",
          willChange: "transform",
          height: "100%",
        }}
      >
        {/* Glow line top */}
        <div
          style={{
            height: "1px",
            background: `linear-gradient(90deg, transparent, ${p.color}88, transparent)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
            flexShrink: 0,
          }}
        />

        {/* Visual */}
        <div
          style={{
            height: "190px",
            position: "relative",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {/* Grid bg */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `linear-gradient(${p.color}15 1px, transparent 1px), linear-gradient(90deg, ${p.color}15 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
              opacity: hovered ? 1 : 0.3,
              transition: "opacity 0.4s ease",
            }}
          />
          {/* Radial glow */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(ellipse at 50% 50%, ${p.color}20 0%, transparent 70%)`,
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.4s ease",
            }}
          />

          {/* Imagen o emoji */}
          {p.imgUrl ? (
            <img
              src={p.imgUrl}
              alt={p.name}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: hovered ? 0.85 : 0.6,
                transition: "opacity 0.4s ease, transform 0.4s ease",
                transform: hovered ? "scale(1.04)" : "scale(1)",
              }}
            />
          ) : (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontSize: "52px",
                  filter: hovered ? `drop-shadow(0 0 20px ${p.color})` : "none",
                  transform: hovered ? "scale(1.15)" : "scale(1)",
                  transition: "all 0.3s ease",
                }}
              >
                {p.emoji}
              </span>
            </div>
          )}

          {/* Scan line */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              height: "2px",
              background: `linear-gradient(90deg, transparent, ${p.color}, transparent)`,
              top: hovered ? "110%" : "-10%",
              transition: hovered ? "top 0.7s ease" : "none",
              opacity: 0.7,
            }}
          />

          {/* ID badge */}
          <div
            style={{
              position: "absolute",
              top: "14px",
              left: "16px",
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "1px",
            }}
          >
            {p.id}
          </div>

          {/* Status badge */}
          <div
            style={{
              position: "absolute",
              top: "12px",
              right: "14px",
              fontFamily: "'Space Mono', monospace",
              fontSize: "8px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: p.status === "archive" ? "rgba(255,255,255,0.3)" : p.color,
              border: `1px solid ${
                p.status === "archive"
                  ? "rgba(255,255,255,0.1)"
                  : p.color + "44"
              }`,
              padding: "3px 8px",
              borderRadius: "20px",
              background:
                p.status === "archive"
                  ? "rgba(255,255,255,0.04)"
                  : `${p.color}11`,
            }}
          >
            {p.status === "archive"
              ? "Archivo"
              : p.href !== "#"
              ? "↗ Ver"
              : "Próximo"}
          </div>
        </div>

        {/* Info */}
        <div
          style={{
            padding: "20px 22px 24px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: p.color,
              marginBottom: "10px",
            }}
          >
            {p.tag}
          </div>
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: "700",
              fontSize: "19px",
              color: "#fff",
              marginBottom: "10px",
              letterSpacing: "-0.3px",
              lineHeight: "1.15",
            }}
          >
            {p.name}
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: "rgba(255,255,255,0.38)",
              lineHeight: "1.6",
              flex: 1,
            }}
          >
            {p.description}
          </div>

          <div
            style={{
              marginTop: "20px",
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: p.color,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateX(0)" : "translateX(-10px)",
              transition: "all 0.25s ease",
            }}
          >
            {p.href !== "#" ? "Visitar proyecto" : "En desarrollo"}{" "}
            <span>→</span>
          </div>
        </div>
      </a>
    </div>
  );
}

// ─── CONTADOR ─────────────────────────────────────────────────────────────────
function Counter({ to, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        let n = 0;
        const step = Math.ceil(to / 40);
        const t = setInterval(() => {
          n += step;
          if (n >= to) {
            setVal(to);
            clearInterval(t);
          } else setVal(n);
        }, 30);
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [heroIn, setHeroIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const projectsRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setHeroIn(true), 80);
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (titleRef.current) {
        const y = window.scrollY;
        titleRef.current.style.transform = `translateY(${y * 0.28}px)`;
        titleRef.current.style.opacity = String(Math.max(0, 1 - y / 500));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400&family=Space+Mono:wght@400;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080808; color: #fff; -webkit-font-smoothing: antialiased; cursor: none; }
        a, button { cursor: none; }
        ::selection { background: #e81c1c; color: #fff; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(36px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin-slow { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes marquee { from { transform:translateX(0); } to { transform:translateX(-50%); } }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
      `}</style>

      <CustomCursor />

      {/* Scanlines */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9990,
          pointerEvents: "none",
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px)",
        }}
      />

      {/* ── NAV ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          height: "56px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(20px, 6vw, 80px)",
          background: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.05)"
            : "1px solid transparent",
          transition: "all 0.4s ease",
        }}
      >
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: "800",
            fontSize: "15px",
            color: "#fff",
            letterSpacing: "-0.3px",
          }}
        >
          <span style={{ color: "#e81c1c" }}>A</span>WD
        </div>
        <button
          onClick={() =>
            projectsRef.current?.scrollIntoView({ behavior: "smooth" })
          }
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "9px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.3)",
            padding: "6px 0",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#e81c1c")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(255,255,255,0.3)")
          }
        >
          Proyectos
        </button>
      </nav>

      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 clamp(20px, 6vw, 80px)",
          position: "relative",
          overflow: "hidden",
          background: "#080808",
        }}
      >
        {/* Grid bg */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage:
              "linear-gradient(rgba(232,28,28,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(232,28,28,0.05) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Radial */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse at 65% 50%, rgba(232,28,28,0.07) 0%, transparent 65%)",
          }}
        />
        {/* Círculos */}
        <div
          style={{
            position: "absolute",
            right: "-10vw",
            top: "50%",
            transform: "translateY(-50%)",
            width: "clamp(280px, 48vw, 580px)",
            height: "clamp(280px, 48vw, 580px)",
            borderRadius: "50%",
            border: "1px solid rgba(232,28,28,0.1)",
            animation: "spin-slow 35s linear infinite",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "22%",
              borderRadius: "50%",
              border: "1px solid rgba(232,28,28,0.07)",
              animation: "spin-slow 22s linear infinite reverse",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "42%",
              borderRadius: "50%",
              border: "1px solid rgba(232,28,28,0.14)",
            }}
          />
        </div>

        <div
          ref={titleRef}
          style={{ position: "relative", zIndex: 2, maxWidth: "820px" }}
        >
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "#e81c1c",
              marginBottom: "28px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              animation: heroIn ? "fadeUp 0.6s ease 0.1s both" : "none",
            }}
          >
            <span
              style={{ width: "28px", height: "1px", background: "#e81c1c" }}
            />
            Zaragoza · Digital · {new Date().getFullYear()}
          </div>

          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: "800",
              fontSize: "clamp(50px, 11vw, 124px)",
              lineHeight: "0.92",
              letterSpacing: "-4px",
              color: "#fff",
              marginBottom: "40px",
              animation: heroIn ? "fadeUp 0.8s ease 0.2s both" : "none",
            }}
          >
            <GlitchText>AGENCIA</GlitchText>
            <br />
            <span style={{ color: "#e81c1c" }}>WEB</span>
            <br />
            <GlitchText>DIGITAL</GlitchText>
            <span
              style={{
                display: "inline-block",
                width: "14px",
                height: "14px",
                background: "#e81c1c",
                borderRadius: "50%",
                marginLeft: "10px",
                marginBottom: "8px",
                animation: "blink 1.2s ease infinite",
                verticalAlign: "middle",
              }}
            />
          </h1>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(15px, 2vw, 18px)",
              color: "rgba(255,255,255,0.3)",
              marginBottom: "48px",
              maxWidth: "400px",
              lineHeight: "1.65",
              fontWeight: "300",
              animation: heroIn ? "fadeUp 0.8s ease 0.35s both" : "none",
            }}
          >
            Proyectos digitales, cultura y creatividad interactiva.
          </p>

          <div
            style={{
              animation: heroIn ? "fadeUp 0.8s ease 0.5s both" : "none",
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <button
              onClick={() =>
                projectsRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                background: "#e81c1c",
                color: "#fff",
                border: "none",
                padding: "16px 32px",
                borderRadius: "2px",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ff2d2d";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 28px rgba(232,28,28,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#e81c1c";
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              Ver proyectos →
            </button>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.18)",
              }}
            >
              {projects.length} proyectos activos
            </span>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          style={{
            position: "absolute",
            bottom: "36px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            opacity: heroIn ? 0.25 : 0,
            transition: "opacity 1.2s ease 1.2s",
          }}
        >
          <div
            style={{
              width: "1px",
              height: "48px",
              background: "linear-gradient(to bottom, transparent, #e81c1c)",
              animation: "float 2s ease infinite",
            }}
          />
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "8px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#e81c1c",
            }}
          >
            scroll
          </span>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "13px 0",
          overflow: "hidden",
          background: "#0d0d0d",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "56px",
            whiteSpace: "nowrap",
            animation: "marquee 22s linear infinite",
            width: "max-content",
          }}
        >
          {[...Array(2)].map((_, k) => (
            <span key={k} style={{ display: "flex", gap: "56px" }}>
              {[
                "Diseño Web",
                "Identidad Visual",
                "3D Interactivo",
                "Cultura Digital",
                "Branding",
                "WordPress",
                "Patrimonio Digital",
                "Experiencias Digitales",
              ].map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "9px",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.13)",
                  }}
                >
                  {t}{" "}
                  <span style={{ color: "#e81c1c", marginLeft: "28px" }}>
                    ✦
                  </span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section
        style={{
          padding: "56px clamp(20px, 6vw, 80px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "40px",
          background: "#0d0d0d",
        }}
      >
        {[
          { val: 8, suffix: "+", label: "Proyectos" },
          { val: 13, suffix: "", label: "Años creando" },
          { val: 100, suffix: "%", label: "Hecho en Zaragoza" },
        ].map((s) => (
          <div key={s.label}>
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: "800",
                fontSize: "clamp(38px, 6vw, 62px)",
                color: "#fff",
                letterSpacing: "-2px",
                lineHeight: 1,
              }}
            >
              <Counter to={s.val} suffix={s.suffix} />
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.22)",
                marginTop: "8px",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </section>

      {/* ── PROYECTOS ── */}
      <section
        ref={projectsRef}
        style={{
          padding: "80px clamp(20px, 6vw, 80px)",
          background: "#080808",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: "48px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            paddingBottom: "24px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: "800",
              fontSize: "clamp(28px, 5vw, 48px)",
              color: "#fff",
              letterSpacing: "-1.5px",
            }}
          >
            Trabajo<span style={{ color: "#e81c1c" }}>.</span>
          </h2>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.18)",
            }}
          >
            {projects.length} proyectos
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
            gap: "18px",
            alignItems: "start",
          }}
        >
          {projects.map((p, i) => (
            <Card3D key={p.id} p={p} index={i} />
          ))}
        </div>
      </section>

      {/* ── SOBRE ── */}
      <section
        style={{
          padding: "80px clamp(20px, 6vw, 80px)",
          background: "#0d0d0d",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div style={{ maxWidth: "680px" }}>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#e81c1c",
              marginBottom: "28px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span
              style={{ width: "22px", height: "1px", background: "#e81c1c" }}
            />
            Sobre el estudio
          </div>
          <p
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: "700",
              fontSize: "clamp(22px, 3.8vw, 34px)",
              color: "#fff",
              lineHeight: "1.28",
              letterSpacing: "-0.5px",
            }}
          >
            "Creo experiencias digitales que mezclan{" "}
            <span style={{ color: "#e81c1c" }}>cultura, historia</span> y
            tecnología. Me gusta construir cosas que no existen todavía."
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          padding: "30px clamp(20px, 6vw, 80px)",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          background: "#080808",
        }}
      >
        <span
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: "800",
            fontSize: "13px",
            color: "#fff",
          }}
        >
          <span style={{ color: "#e81c1c" }}>A</span>WD —{" "}
          {new Date().getFullYear()}
        </span>
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "9px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.13)",
          }}
        >
          Hecho con creatividad · Zaragoza
        </span>
      </footer>
    </>
  );
}
