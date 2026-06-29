"use client";

import Link from "next/link";
import { ArrowRight, Calendar, ChevronRight, Clock, Tag } from "lucide-react";
import { useEffect, useRef } from "react";
import SectionHeader from "../ui/SectionHeader";
import Badge from "../ui/Badge";

/* ──────────────────────────────────────
   PLACEHOLDER DATA
   Replace with real data from your lib/
   Replace content, href, date, and tags
──────────────────────────────────────── */
const NEWS_ITEMS = [
  {
    id: 1,
    tag: "Award",
    tagVariant: "gold" as const,
    headline: "Professor [Faculty Name] receives National Award for Outstanding Contributions",
    summary: "Placeholder: Replace with the actual award name, date, and faculty achievement details.",
    date: "June 2025",
    href: "#",
  },
  {
    id: 2,
    tag: "Publication",
    tagVariant: "teal" as const,
    headline: "Research Paper on [Topic] Published in [Journal Name]",
    summary: "Placeholder: Replace with actual journal, co-authors, and research significance.",
    date: "May 2025",
    href: "#",
  },
  {
    id: 3,
    tag: "Admissions",
    tagVariant: "gold" as const,
    headline: "PhD Admissions 2025–26 Now Open — Applications Invited",
    summary: "Placeholder: Replace with actual application deadlines, eligibility criteria, and portal link.",
    date: "April 2025",
    href: "/join/phd",
  },
  {
    id: 4,
    tag: "Achievement",
    tagVariant: "teal" as const,
    headline: "Student [Name] wins [Competition Name] at [Institute/Conference]",
    summary: "Placeholder: Describe the competition, achievement, and student's research area.",
    date: "March 2025",
    href: "#",
  },
];

const EVENTS_ITEMS = [
  {
    id: 1,
    title: "Workshop on [Topic] — Placeholder Event Title",
    date: "July 15, 2025",
    time: "10:00 AM – 5:00 PM IST",
    type: "Workshop",
    location: "CSE Seminar Hall, IIT Indore",
    href: "#",
  },
  {
    id: 2,
    title: "Department Colloquium: [Speaker Name] on [Research Topic]",
    date: "July 22, 2025",
    time: "3:30 PM IST",
    type: "Colloquium",
    location: "Lecture Hall 1, Academic Building",
    href: "#",
  },
  {
    id: 3,
    title: "Symposium [Edition] — Annual CSE Research Symposium",
    date: "August 5–6, 2025",
    time: "9:00 AM – 6:00 PM IST",
    type: "Symposium",
    location: "IIT Indore Campus",
    href: "#",
  },
  {
    id: 4,
    title: "Short-Term Course: [Course Title] (AICTE-Sponsored)",
    date: "August 18–22, 2025",
    time: "Full Day",
    type: "Course",
    location: "CSE Department, IIT Indore",
    href: "#",
  },
  {
    id: 5,
    title: "International Conference on [Field] (ICXXX 2025)",
    date: "September 12–14, 2025",
    time: "All Day",
    type: "Conference",
    location: "IIT Indore + Virtual",
    href: "#",
  },
];

const EVENT_TYPE_COLORS: Record<string, string> = {
  Workshop: "bg-gold-500/15 text-gold-600 dark:text-gold-400",
  Colloquium: "bg-tech-500/10 text-tech-500 dark:text-tech-400",
  Symposium: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  Course: "bg-green-500/10 text-green-600 dark:text-green-400",
  Conference: "bg-red-500/10 text-red-600 dark:text-red-400",
};

export default function NewsEvents() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll(".reveal");
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="py-20 md:py-28 bg-[var(--bg-page)]"
      aria-label="News and events"
      ref={ref}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
        {/* Header */}
        <div className="mb-14 reveal">
          <SectionHeader
            eyebrow="Updates"
            title="News &amp; Events"
            subtitle="Stay connected with the latest announcements, achievements, and upcoming events from the CSE Department."
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12">

          {/* ── NEWS COLUMN ── */}
          <div className="reveal reveal-left">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-bold text-xl text-navy-900 dark:text-white flex items-center gap-2">
                <Tag size={18} className="text-gold-500" />
                Latest News
              </h3>
              <Link
                href="/news"
                className="text-xs font-semibold text-gold-600 dark:text-gold-400 hover:text-gold-500 flex items-center gap-1 transition-colors"
              >
                All news <ArrowRight size={12} />
              </Link>
            </div>

            <div className="space-y-4">
              {NEWS_ITEMS.map((item, i) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group cse-card rounded-xl p-4 md:p-5 flex gap-4 hover:border-gold-500/30"
                >
                  {/* Index number */}
                  <div className="text-3xl font-bold font-mono text-gold-500/15 dark:text-gold-500/10 leading-none flex-shrink-0 w-8 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="flex flex-col gap-1.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                          item.tagVariant === "gold"
                            ? "bg-gold-500/10 text-gold-600 dark:text-gold-400 border-gold-500/20"
                            : "bg-tech-500/10 text-tech-600 dark:text-tech-400 border-tech-500/20"
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">{item.date}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-navy-900 dark:text-white leading-snug group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
                      {item.headline}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ── EVENTS COLUMN ── */}
          <div className="reveal reveal-right">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-bold text-xl text-navy-900 dark:text-white flex items-center gap-2">
                <Calendar size={18} className="text-tech-400" />
                Upcoming Events
              </h3>
              <Link
                href="/events"
                className="text-xs font-semibold text-tech-500 dark:text-tech-400 hover:text-tech-400 flex items-center gap-1 transition-colors"
              >
                All events <ArrowRight size={12} />
              </Link>
            </div>

            <div className="space-y-3">
              {EVENTS_ITEMS.map((event) => (
                <Link
                  key={event.id}
                  href={event.href}
                  className="group cse-card rounded-xl p-4 flex gap-4 hover:border-tech-500/30"
                >
                  {/* Date block */}
                  <div className="flex flex-col items-center justify-center bg-navy-900 dark:bg-navy-800 rounded-lg px-3 py-2 flex-shrink-0 min-w-[52px] text-center border border-white/5">
                    <span className="text-gold-400 text-[10px] font-bold uppercase tracking-widest">
                      {event.date.split(" ")[0].slice(0, 3)}
                    </span>
                    <span className="text-white font-bold font-mono text-lg leading-tight">
                      {event.date.replace(/[^0-9–,]/g, "").replace(",", "").trim().slice(0, 2)}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          EVENT_TYPE_COLORS[event.type] || "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {event.type}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-navy-900 dark:text-white leading-snug group-hover:text-tech-500 dark:group-hover:text-tech-400 transition-colors line-clamp-2">
                      {event.title}
                    </h4>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        {event.time}
                      </span>
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>

                  <ChevronRight
                    size={14}
                    className="text-gray-400 group-hover:text-tech-400 flex-shrink-0 mt-1 group-hover:translate-x-0.5 transition-all"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
