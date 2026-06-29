"use client";

import { useState } from "react";
import { Mail, ExternalLink, Search, ChevronDown } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/app/components/ui/PageHeader";
import PlaceholderImage from "@/app/components/ui/PlaceholderImage";
import Badge from "@/app/components/ui/Badge";

/* ──────────────────────────────────────
   PLACEHOLDER FACULTY DATA
   Replace each object with real faculty
   data from your lib/facultyData.ts
──────────────────────────────────────── */
const PLACEHOLDER_HOD = {
  name: "Dr. Head of Department",
  designation: "Head of Department & Professor",
  education: "Ph.D. from [University Name] — Replace with real credentials",
  specialization:
    "Replace with actual research areas: e.g., Algorithmic Graph Theory, Computational Complexity, Expanders and Ramanujan Graphs.",
  email: "hodcse@iiti.ac.in",
  phone: "+91-731-660-XXXX",
  profileUrl: "#",
  areas: ["Algorithms", "Graph Theory", "Complexity"],
};

/* 12 placeholder faculty cards — clone and adjust as needed */
const PLACEHOLDER_FACULTY = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Dr. Faculty Name ${i + 1}`,
  designation: i % 3 === 0 ? "Professor" : i % 3 === 1 ? "Associate Professor" : "Assistant Professor",
  email: `faculty${i + 1}@iiti.ac.in`,
  profileUrl: "#",
  specialization: "Research Area Placeholder — Replace with actual specialization",
  areas: [["AI/ML", "Deep Learning"], ["Algorithms", "Theory"], ["Security", "Networks"], ["Vision", "Robotics"], ["NLP", "LLMs"], ["Big Data", "Mining"]][i % 6],
  education: "Ph.D., [University Name] — Replace with actual degree and institution",
}));

const ALL_AREAS = ["All", "AI/ML", "Algorithms", "Security", "Vision", "NLP", "Big Data", "Systems", "Theory"];

export default function FacultyPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = PLACEHOLDER_FACULTY.filter((f) => {
    const matchesArea = filter === "All" || f.areas.some((a) => a.toLowerCase().includes(filter.toLowerCase()));
    const matchesSearch =
      !search ||
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.specialization.toLowerCase().includes(search.toLowerCase());
    return matchesArea && matchesSearch;
  });

  return (
    <>
      <PageHeader
        eyebrow="People"
        title="Our Faculty"
        subtitle="World-class researchers and dedicated educators committed to advancing knowledge and mentoring the next generation."
        breadcrumbs={[{ label: "People" }, { label: "Faculty" }]}
      />

      <div className="bg-[var(--bg-page)] py-16 md:py-20">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12 space-y-16">

          {/* ── Head of Department ── */}
          <section aria-label="Head of Department">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-6 h-0.5 bg-gold-500" />
              <h2 className="font-display font-bold text-xl text-navy-900 dark:text-white uppercase tracking-wide text-sm">
                Head of Department
              </h2>
            </div>

            <div className="cse-card rounded-2xl overflow-hidden">
              <div className="flex flex-col md:flex-row gap-0 md:gap-0">
                {/* Portrait */}
                <div className="md:w-56 lg:w-64 flex-shrink-0">
                  <PlaceholderImage
                    label="HoD Portrait"
                    aspectRatio="1/1"
                    hint="Replace with /facultypng/[hod-name].jpg — 400×400 px"
                    accent="gold"
                    className="rounded-none md:rounded-l-2xl h-56 md:h-full"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 p-6 md:p-8 lg:p-10 flex flex-col gap-4">
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gold-600 dark:text-gold-400 border border-gold-500/25 bg-gold-500/8 px-2 py-0.5 rounded-full mb-2">
                      Head of Department
                    </span>
                    <h3 className="font-display font-bold text-2xl text-navy-900 dark:text-white">
                      {PLACEHOLDER_HOD.name}
                    </h3>
                    <p className="text-gold-600 dark:text-gold-400 font-semibold text-sm mt-1">
                      {PLACEHOLDER_HOD.designation}
                    </p>
                    <p className="text-gray-400 text-xs italic mt-0.5">
                      {PLACEHOLDER_HOD.education}
                    </p>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    <span className="font-semibold text-gray-700 dark:text-gray-200">Specialization: </span>
                    {PLACEHOLDER_HOD.specialization}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {PLACEHOLDER_HOD.areas.map((a) => (
                      <Badge key={a} variant="gold" size="sm">{a}</Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2 border-t border-[var(--border-subtle)]">
                    <a
                      href={`mailto:${PLACEHOLDER_HOD.email}`}
                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
                    >
                      <Mail size={13} /> {PLACEHOLDER_HOD.email}
                    </a>
                    <Link
                      href={PLACEHOLDER_HOD.profileUrl}
                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
                    >
                      <ExternalLink size={13} /> View Full Profile
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── Faculty Grid ── */}
          <section aria-label="Faculty members">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-6 h-0.5 bg-gold-500" />
                <h2 className="font-display font-bold text-xl text-navy-900 dark:text-white">
                  Faculty Members
                </h2>
                <span className="text-xs text-gray-400 font-mono">({filtered.length} shown)</span>
              </div>

              {/* Search */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search faculty…"
                  className="pl-8 pr-4 py-2 text-sm rounded-lg border border-[var(--border-default)] bg-[var(--card-bg)] text-[var(--text-primary)] placeholder-gray-400 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all w-56"
                />
              </div>
            </div>

            {/* Area filters */}
            <div className="flex flex-wrap gap-2 mb-8">
              {ALL_AREAS.map((area) => (
                <button
                  key={area}
                  onClick={() => setFilter(area)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    filter === area
                      ? "bg-gold-500 text-navy-900 shadow-glow-gold"
                      : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:bg-gold-500/10 hover:text-gold-600 dark:hover:text-gold-400 border border-[var(--border-default)]"
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map((faculty) => (
                <div key={faculty.id} className="group cse-card rounded-2xl overflow-hidden flex flex-col">
                  {/* Portrait */}
                  <div className="relative">
                    <PlaceholderImage
                      label="Faculty Portrait"
                      aspectRatio="4/3"
                      hint={`Replace: /facultypng/[name].jpg`}
                      accent="gold"
                    />
                    <div className="absolute inset-0 bg-navy-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <a
                        href={`mailto:${faculty.email}`}
                        className="w-9 h-9 rounded-full bg-white/15 border border-white/20 flex items-center justify-center text-white hover:bg-gold-500 hover:border-gold-500 transition-all"
                        aria-label={`Email ${faculty.name}`}
                      >
                        <Mail size={14} />
                      </a>
                      <Link
                        href={faculty.profileUrl}
                        className="w-9 h-9 rounded-full bg-white/15 border border-white/20 flex items-center justify-center text-white hover:bg-gold-500 hover:border-gold-500 transition-all"
                        aria-label="View profile"
                      >
                        <ExternalLink size={14} />
                      </Link>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4 flex flex-col gap-2 flex-1">
                    <div>
                      <h3 className="font-display font-bold text-sm text-navy-900 dark:text-white leading-snug">
                        {faculty.name}
                      </h3>
                      <p className="text-[11px] text-gold-600 dark:text-gold-400 font-semibold mt-0.5">
                        {faculty.designation}
                      </p>
                      <p className="text-[10px] text-gray-400 italic mt-0.5 line-clamp-1">
                        {faculty.education}
                      </p>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed flex-1 line-clamp-2">
                      {faculty.specialization}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {faculty.areas.map((a) => (
                        <Badge key={a} variant="gold" size="sm">{a}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <p className="text-lg font-semibold mb-1">No faculty found</p>
                <p className="text-sm">Try a different search term or filter.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
