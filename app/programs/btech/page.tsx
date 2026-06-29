import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, GraduationCap, BookOpen, Users, Trophy } from "lucide-react";
import PageHeader from "@/app/components/ui/PageHeader";
import SectionHeader from "@/app/components/ui/SectionHeader";
import PlaceholderImage from "@/app/components/ui/PlaceholderImage";

export const metadata: Metadata = { title: "B.Tech Program" };

/* ── Placeholder semester/course structure ── */
const SEMESTERS = [
  {
    sem: "Semester I",
    credits: "XX",
    courses: [
      "Introduction to Computer Science (CS 101) — Replace",
      "Mathematics I (MA 101) — Replace",
      "Engineering Drawing / Workshop — Replace",
      "Physics / Chemistry — Replace",
    ],
  },
  {
    sem: "Semester II",
    credits: "XX",
    courses: [
      "Programming & Data Structures (CS 102) — Replace",
      "Mathematics II (MA 102) — Replace",
      "Electronics Basics — Replace",
      "Communication Skills — Replace",
    ],
  },
  {
    sem: "Semester III",
    credits: "XX",
    courses: [
      "Algorithms (CS 201) — Replace",
      "Discrete Mathematics (CS 202) — Replace",
      "Computer Organization (CS 203) — Replace",
      "OOP with Java / Python (CS 204) — Replace",
    ],
  },
  {
    sem: "Semester IV",
    credits: "XX",
    courses: [
      "Operating Systems (CS 301) — Replace",
      "Database Management (CS 302) — Replace",
      "Theory of Computation (CS 303) — Replace",
      "Software Engineering (CS 304) — Replace",
    ],
  },
];

const HIGHLIGHTS = [
  "4-year residential program with JEE Advanced admission",
  "Replace: Core curriculum detail",
  "Replace: Specialization/elective tracks available",
  "Replace: Industry internship / project requirement",
  "Replace: Placement statistics or notable recruiters",
  "Replace: Student clubs and extracurriculars",
];

export default function BtechPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="B.Tech in Computer Science &amp; Engineering"
        subtitle="A rigorous four-year undergraduate program that combines strong theoretical foundations with hands-on experience, preparing graduates for world-class careers and research."
        breadcrumbs={[{ label: "Academics" }, { label: "Programs" }, { label: "B.Tech" }]}
      />

      <div className="bg-[var(--bg-page)]">

        {/* ── Overview Grid ── */}
        <section className="py-20 md:py-24">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-start">

              {/* Text */}
              <div className="space-y-8">
                <SectionHeader eyebrow="Program" title="About the B.Tech Program" align="left" />

                <div className="prose prose-gray dark:prose-invert max-w-none space-y-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  <p>
                    The B.Tech. Program in Computer Science and Engineering is a four-year program with
                    selection through the Joint Entrance Examination (JEE Advanced). Replace this
                    paragraph with the actual program description.
                  </p>
                  <p>
                    <strong className="text-gray-800 dark:text-gray-200">Replace</strong> with details
                    about the curriculum philosophy, credit structure, lab hours, and what distinguishes
                    this program from peers.
                  </p>
                </div>

                {/* Program quick facts */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon: GraduationCap, value: "4 Years", label: "Duration" },
                    { icon: BookOpen, value: "XXX", label: "Credits (Replace)" },
                    { icon: Users, value: "XX/batch", label: "Intake (Replace)" },
                    { icon: Trophy, value: "JEE Adv.", label: "Admission" },
                  ].map(({ icon: Icon, value, label }) => (
                    <div key={label} className="cse-card rounded-xl p-4 text-center flex flex-col items-center gap-2">
                      <Icon size={18} className="text-gold-500" />
                      <div className="text-base font-bold font-mono text-navy-900 dark:text-white">{value}</div>
                      <div className="text-[11px] text-gray-500">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights checklist */}
                <ul className="space-y-3">
                  {HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle2 size={15} className="text-gold-500 mt-0.5 flex-shrink-0" />
                      <span className={item.startsWith("Replace") ? "italic opacity-60" : ""}>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/join/btech"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold text-sm rounded-xl transition-all hover:-translate-y-0.5 shadow-glow-gold"
                  >
                    Admission Info <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/teaching/courses"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border-default)] text-[var(--text-secondary)] hover:border-gold-500/40 hover:text-gold-600 dark:hover:text-gold-400 font-semibold text-sm rounded-xl transition-all"
                  >
                    Course Catalog <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Image */}
              <div className="space-y-4">
                <PlaceholderImage
                  label="B.Tech Students / Campus"
                  aspectRatio="4/3"
                  hint="Replace with photo of BTech students in lab or campus — 800×600 px"
                  accent="gold"
                  className="rounded-2xl"
                />
                <p className="text-xs text-gray-400 text-center italic">← Replace with an actual photo</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Curriculum Placeholder ── */}
        <section className="py-20 bg-[var(--bg-subtle)] dark:bg-navy-800">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="text-center mb-14">
              <SectionHeader
                eyebrow="Curriculum"
                title="Sample Course Structure"
                subtitle="Placeholder semester breakdown — replace with the actual semester-wise course list from the department's academic calendar."
                align="center"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SEMESTERS.map(({ sem, credits, courses }) => (
                <div key={sem} className="cse-card rounded-2xl p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-sm text-navy-900 dark:text-white">{sem}</h3>
                    <span className="text-[10px] font-bold text-gold-600 dark:text-gold-400 border border-gold-500/25 bg-gold-500/10 px-2 py-0.5 rounded-full font-mono">
                      {credits} cr
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {courses.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400 italic">
                        <span className="w-1 h-1 rounded-full bg-gold-500/50 mt-1.5 flex-shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-8 italic">
              Placeholder curriculum above — replace with actual semester-wise course structure from the official B.Tech schedule.
            </p>
          </div>
        </section>

      </div>
    </>
  );
}
