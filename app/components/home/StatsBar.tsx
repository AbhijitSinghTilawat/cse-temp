"use client";

import { useEffect, useRef, useState } from "react";
import { Users, BookOpen, FlaskConical, Award } from "lucide-react";

const STATS = [
  {
    value: 35,
    suffix: "+",
    label: "Faculty Members",
    sublabel: "Across 9 research areas",
    icon: Users,
    color: "text-gold-500",
    bg: "bg-gold-500/10",
    border: "border-gold-500/20",
  },
  {
    value: 500,
    suffix: "+",
    label: "Publications",
    sublabel: "Journals, conferences & patents",
    icon: BookOpen,
    color: "text-tech-400",
    bg: "bg-tech-500/10",
    border: "border-tech-500/20",
  },
  {
    value: 20,
    suffix: "+",
    label: "Research Labs",
    sublabel: "State-of-the-art facilities",
    icon: FlaskConical,
    color: "text-gold-400",
    bg: "bg-gold-500/10",
    border: "border-gold-500/20",
  },
  {
    value: 200,
    suffix: "+",
    label: "Ongoing Projects",
    sublabel: "Funded research & collaborations",
    icon: Award,
    color: "text-tech-300",
    bg: "bg-tech-500/10",
    border: "border-tech-500/20",
  },
];

/* Simple counter hook */
function useCounter(target: number, duration: number = 1600, started: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);

  return count;
}

function StatItem({ value, suffix, label, sublabel, icon: Icon, color, bg, border, started }: (typeof STATS)[0] & { started: boolean }) {
  const count = useCounter(value, 1800, started);

  return (
    <div className={`flex flex-col items-center text-center p-6 md:p-8 rounded-2xl border ${border} ${bg} group hover:scale-105 transition-transform duration-300`}>
      <div className={`w-12 h-12 rounded-xl ${bg} border ${border} flex items-center justify-center mb-4`}>
        <Icon size={22} className={color} />
      </div>
      <div className={`text-4xl md:text-5xl font-bold font-mono ${color} mb-1.5`}>
        {count}
        <span className="text-3xl">{suffix}</span>
      </div>
      <div className="text-white font-semibold text-base mb-1">{label}</div>
      <div className="text-white/40 text-xs">{sublabel}</div>
    </div>
  );
}

export default function StatsBar() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="bg-navy-900 dark:bg-navy-950 border-t border-white/5 py-16 md:py-20"
      aria-label="Department statistics"
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat) => (
            <StatItem key={stat.label} {...stat} started={started} />
          ))}
        </div>
      </div>
    </section>
  );
}
