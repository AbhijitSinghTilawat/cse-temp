"use client";

import { useState } from "react";
import { Search, GraduationCap } from "lucide-react";
import PageHeader from "@/app/components/ui/PageHeader";
import PlaceholderImage from "@/app/components/ui/PlaceholderImage";
import Badge from "@/app/components/ui/Badge";

/* ──────────────────────────────────────
   PLACEHOLDER PhD STUDENT DATA
   Replace with real data from lib/phdStudentData.ts
   Add actual student names, roll numbers, supervisors
──────────────────────────────────────── */
const PLACEHOLDER_PHD_STUDENTS = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  name: `PhD Scholar Name ${i + 1}`,
  rollNo: `20XXCS[XXXX] — Replace`,
  supervisor: `Dr. Supervisor Name — Replace with actual supervisor`,
  cosupervisor: i % 3 === 0 ? `Dr. Co-Supervisor Name — Replace` : null,
  researchArea: ["AI/ML", "Algorithms", "Security", "Vision", "NLP", "Big Data", "Systems", "Theory", "Bioinformatics"][i % 9],
  year: 2020 + (i % 5),
  status: i % 5 === 0 ? "Submitted" : "Ongoing",
  thesisTitle: `Research Thesis Title — Replace with Actual Title ${i + 1}`,
}));

const AREAS = ["All", "AI/ML", "Algorithms", "Security", "Vision", "NLP", "Big Data", "Systems", "Theory", "Bioinformatics"];
const YEARS = ["All", "2024", "2023", "2022", "2021", "2020", "2019", "Before 2019"];

export default function PhDStudentsPage() {
  const [areaFilter, setAreaFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = PLACEHOLDER_PHD_STUDENTS.filter((s) => {
    const matchesArea = areaFilter === "All" || s.researchArea === areaFilter;
    const matchesYear = yearFilter === "All" || s.year.toString() === yearFilter;
    const matchesSearch =
      !search ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.researchArea.toLowerCase().includes(search.toLowerCase());
    return matchesArea && matchesYear && matchesSearch;
  });

  return (
    <>
      <PageHeader
        eyebrow="People"
        title="PhD Scholars"
        subtitle="Our doctoral scholars conduct pioneering research across all CSE domains, guided by expert faculty mentors."
        breadcrumbs={[{ label: "People" }, { label: "PhD Students" }]}
      />

      <div className="bg-[var(--bg-page)] py-16 md:py-20">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12 space-y-8">

          {/* Filters */}
          <div className="cse-card rounded-2xl p-5 flex flex-col sm:flex-row gap-4 flex-wrap items-start sm:items-center">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search scholars…"
                className="w-full pl-8 pr-4 py-2 text-sm rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] placeholder-gray-400 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all"
              />
            </div>

            {/* Area filter */}
            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] focus:outline-none focus:border-gold-500/50 transition-all"
            >
              {AREAS.map((a) => <option key={a}>{a}</option>)}
            </select>

            {/* Year filter */}
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="px-3 py-2 text-sm rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] focus:outline-none focus:border-gold-500/50 transition-all"
            >
              {YEARS.map((y) => <option key={y}>{y === "All" ? "All Years" : `Joined ${y}`}</option>)}
            </select>

            <span className="text-xs text-gray-400 font-mono ml-auto">
              {filtered.length} scholar{filtered.length !== 1 ? "s" : ""} shown
            </span>
          </div>

          {/* Student grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((student) => (
              <div key={student.id} className="cse-card rounded-2xl overflow-hidden flex flex-col group">
                {/* Portrait */}
                <div className="relative">
                  <PlaceholderImage
                    label="Student Photo"
                    aspectRatio="1/1"
                    hint={`Replace: /phdpng/${student.rollNo}.jpg`}
                    accent="teal"
                  />
                  {/* Status badge */}
                  <span
                    className={`absolute top-2 right-2 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      student.status === "Submitted"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : "bg-tech-500/20 text-tech-400 border-tech-500/30"
                    }`}
                  >
                    {student.status}
                  </span>
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <div>
                    <h3 className="font-display font-bold text-sm text-navy-900 dark:text-white leading-snug italic">
                      {student.name}
                    </h3>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{student.rollNo}</p>
                  </div>

                  <Badge variant="teal" size="sm">{student.researchArea}</Badge>

                  <div className="space-y-1 text-[11px] text-gray-500 dark:text-gray-400">
                    <p><span className="font-semibold text-gray-600 dark:text-gray-300">Advisor:</span> {student.supervisor}</p>
                    {student.cosupervisor && (
                      <p><span className="font-semibold text-gray-600 dark:text-gray-300">Co-Advisor:</span> {student.cosupervisor}</p>
                    )}
                    <p><span className="font-semibold text-gray-600 dark:text-gray-300">Joined:</span> {student.year}</p>
                  </div>

                  <p className="text-[11px] text-gray-400 dark:text-gray-500 italic line-clamp-2 border-t border-[var(--border-subtle)] pt-2 mt-auto">
                    {student.thesisTitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <GraduationCap size={40} className="text-gray-300 dark:text-gray-700 mx-auto mb-4" />
              <p className="text-lg font-semibold text-gray-500">No scholars found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your filters or search term.</p>
            </div>
          )}

          {/* Placeholder note */}
          <div className="rounded-xl bg-gold-500/5 border border-gold-500/20 px-6 py-4 text-sm text-gold-600 dark:text-gold-400 italic">
            ℹ️ All student names, roll numbers, supervisors, and thesis titles above are placeholders.
            Replace by importing real data from <code className="font-mono text-xs">lib/phdStudentData.ts</code>.
          </div>

        </div>
      </div>
    </>
  );
}
