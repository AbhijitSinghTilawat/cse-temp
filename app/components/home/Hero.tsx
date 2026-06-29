"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Microscope } from "lucide-react";

/* ── Rotating research phrases ── */
const RESEARCH_AREAS = [
  "Artificial Intelligence & Machine Learning",
  "Algorithms & Theoretical CS",
  "Computer Vision & Robotics",
  "Natural Language Processing",
  "Cybersecurity & Systems",
  "Bioinformatics & Health Informatics",
  "Quantum Computing",
  "Human-Computer Interaction",
];

/* ── Quick hero stats ── */
const HERO_STATS = [
  { value: "35+", label: "Faculty Members", icon: Users },
  { value: "400+", label: "Research Publications", icon: BookOpen },
  { value: "20+", label: "Active Research Labs", icon: Microscope },
];

/* ── Network graph node positions (relative, 0–100) ── */
const NODES = [
  { cx: 50, cy: 50, r: 8 },
  { cx: 20, cy: 20, r: 5 },
  { cx: 80, cy: 20, r: 5 },
  { cx: 20, cy: 80, r: 5 },
  { cx: 80, cy: 80, r: 5 },
  { cx: 50, cy: 10, r: 4 },
  { cx: 90, cy: 50, r: 4 },
  { cx: 10, cy: 50, r: 4 },
  { cx: 50, cy: 90, r: 4 },
  { cx: 35, cy: 35, r: 3 },
  { cx: 65, cy: 35, r: 3 },
  { cx: 35, cy: 65, r: 3 },
  { cx: 65, cy: 65, r: 3 },
];

const EDGES = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [1, 5], [2, 6], [3, 7], [4, 8],
  [0, 9], [0, 10], [0, 11], [0, 12],
  [1, 9], [2, 10], [3, 11], [4, 12],
  [5, 10], [6, 12], [7, 9], [8, 11],
];

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [typing, setTyping] = useState(true);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  /* Fade-in on mount */
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  /* Typewriter effect */
  useEffect(() => {
    const full = RESEARCH_AREAS[phraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayText.length < full.length) {
        timeout = setTimeout(() => setDisplayText(full.slice(0, displayText.length + 1)), 45);
      } else {
        timeout = setTimeout(() => setTyping(false), 2400);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => setDisplayText((t) => t.slice(0, -1)), 22);
      } else {
        setPhraseIndex((i) => (i + 1) % RESEARCH_AREAS.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, typing, phraseIndex]);

  return (
    <section
      ref={ref}
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-navy-900 dark:bg-navy-950"
      aria-label="Hero section"
    >
      {/* ── Background dots pattern ── */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Ambient gradient glows ── */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-tech-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12 w-full py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* ── LEFT: Text content ── */}
          <div
            className={`space-y-8 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-0.5 bg-gold-500" />
              <span className="text-gold-400 text-xs font-bold tracking-[0.2em] uppercase">
                IIT Indore · Est. 2009
              </span>
            </div>

            {/* Main headline */}
            <div>
              <h1 className="font-display font-bold leading-[1.08] tracking-tight">
                <span className="block text-4xl sm:text-5xl xl:text-6xl text-white mb-2">
                  Advancing the
                </span>
                <span className="block text-4xl sm:text-5xl xl:text-6xl text-gold-gradient mb-2">
                  Frontiers of
                </span>
                <span className="block text-4xl sm:text-5xl xl:text-6xl text-white">
                  Computation
                </span>
              </h1>
            </div>

            {/* Typewriter research area */}
            <div className="min-h-[3rem] flex items-start">
              <p className="text-base md:text-lg text-white/50 font-medium leading-relaxed">
                Currently pioneering:{" "}
                <span className="text-tech-400 font-semibold typewriter-cursor">
                  {displayText}
                </span>
              </p>
            </div>

            {/* Description */}
            <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-xl">
              The CSE Department at IIT Indore brings together exceptional faculty and
              students to push the boundaries of computer science through rigorous
              research, innovative teaching, and real-world impact.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/research"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm rounded-xl transition-all duration-300 shadow-glow-gold hover:shadow-[0_0_30px_rgba(212,160,23,0.5)] hover:-translate-y-0.5"
              >
                Explore Research
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/people/faculty"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-white/8 hover:bg-white/15 text-white font-semibold text-sm rounded-xl border border-white/15 hover:border-white/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                Meet Our Faculty
                <ArrowRight size={16} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>

            {/* Inline stats */}
            <div className="flex flex-wrap gap-6 pt-4 border-t border-white/10">
              {HERO_STATS.map(({ value, label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white font-mono">{value}</div>
                    <div className="text-xs text-white/45 whitespace-nowrap">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Network visualization ── */}
          <div
            className={`hidden lg:flex items-center justify-center transition-all duration-1000 delay-300 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
            aria-hidden="true"
          >
            <div className="relative w-full max-w-lg aspect-square">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-white/5" />
              <div className="absolute inset-8 rounded-full border border-gold-500/10" />

              {/* SVG Network */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Edges */}
                {EDGES.map(([a, b], i) => (
                  <line
                    key={i}
                    x1={NODES[a].cx}
                    y1={NODES[a].cy}
                    x2={NODES[b].cx}
                    y2={NODES[b].cy}
                    stroke="rgba(34, 211, 238, 0.15)"
                    strokeWidth="0.3"
                    className="network-edge"
                    style={{ animationDelay: `${i * 0.18}s` }}
                  />
                ))}

                {/* Nodes */}
                {NODES.map((node, i) => (
                  <g key={i} className="network-node" style={{ animationDelay: `${i * 0.25}s` }}>
                    {/* Outer glow ring */}
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r + 2}
                      fill="none"
                      stroke={i === 0 ? "rgba(212,160,23,0.3)" : "rgba(34,211,238,0.15)"}
                      strokeWidth="0.3"
                    />
                    {/* Main node */}
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r}
                      fill={i === 0 ? "#D4A017" : i % 3 === 0 ? "#06B6D4" : "#1A3880"}
                      opacity={i === 0 ? 0.9 : 0.6}
                    />
                    {/* Inner highlight */}
                    <circle
                      cx={node.cx - node.r * 0.25}
                      cy={node.cy - node.r * 0.25}
                      r={node.r * 0.3}
                      fill="rgba(255,255,255,0.3)"
                    />
                  </g>
                ))}
              </svg>

              {/* Center label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-gold-400 font-mono text-sm font-bold tracking-widest">CSE</div>
                  <div className="text-white/30 text-[10px] tracking-wider">IITI</div>
                </div>
              </div>

              {/* Floating labels */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-navy-800/80 border border-white/10 text-[9px] text-tech-400 font-mono whitespace-nowrap">
                AI / ML
              </div>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-navy-800/80 border border-white/10 text-[9px] text-tech-400 font-mono whitespace-nowrap">
                Systems &amp; Algorithms
              </div>
              <div className="absolute left-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-navy-800/80 border border-white/10 text-[9px] text-gold-400 font-mono whitespace-nowrap">
                Theory
              </div>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-navy-800/80 border border-white/10 text-[9px] text-gold-400 font-mono whitespace-nowrap">
                Vision
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25 animate-bounce">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
          <rect x="1" y="1" width="12" height="18" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="7" r="2.5" fill="currentColor" className="animate-pulse" />
        </svg>
      </div>
    </section>
  );
}
