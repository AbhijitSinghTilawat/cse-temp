"use client";

import Link from "next/link";
import { ArrowRight, Mail, ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";
import SectionHeader from "../ui/SectionHeader";
import PlaceholderImage from "../ui/PlaceholderImage";
import Badge from "../ui/Badge";

/* ────────────────────────────────────────
   Replace these placeholder objects with
   real faculty data from your data files.
   Each object maps to one faculty card.
──────────────────────────────────────── */
const FEATURED_FACULTY = [
  {
    id: 1,
    name: "Dr. Faculty Name",
    designation: "Associate Professor",
    specialization: "Artificial Intelligence, Deep Learning, Computer Vision",
    email: "faculty1@iiti.ac.in",
    profileUrl: "#",
    researchAreas: ["AI/ML", "Computer Vision"],
    highlight: "Recipient of [Award Name] 2024 — replace with actual achievement",
  },
  {
    id: 2,
    name: "Professor Name",
    designation: "Professor",
    specialization: "Algorithms, Graph Theory, Computational Complexity",
    email: "faculty2@iiti.ac.in",
    profileUrl: "#",
    researchAreas: ["Algorithms", "Theory"],
    highlight: "Lead PI on [Funding Agency] Grant — replace with real project",
  },
  {
    id: 3,
    name: "Dr. Faculty Name",
    designation: "Assistant Professor",
    specialization: "NLP, Large Language Models, Text Mining",
    email: "faculty3@iiti.ac.in",
    profileUrl: "#",
    researchAreas: ["NLP", "LLMs"],
    highlight: "Best Paper at [Conference Name] — replace with actual award",
  },
  {
    id: 4,
    name: "Professor Name",
    designation: "Professor & HoD",
    specialization: "Cybersecurity, Cryptography, Network Security",
    email: "faculty4@iiti.ac.in",
    profileUrl: "#",
    researchAreas: ["Security", "Cryptography"],
    highlight: "[International Collaboration] — replace with actual collaboration detail",
  },
];

export default function FacultySpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll(".reveal");
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="py-20 md:py-28 bg-[var(--bg-subtle)] dark:bg-navy-800"
      aria-label="Featured faculty"
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12" ref={ref}>
        {/* Header */}
        <div className="mb-14 reveal">
          <SectionHeader
            eyebrow="Faculty"
            title="Exceptional Researchers &amp; Educators"
            subtitle="Our faculty members are internationally recognized leaders who combine rigorous research with dedicated mentorship."
            align="center"
          />
        </div>

        {/* Faculty cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 stagger-children">
          {FEATURED_FACULTY.map((faculty) => (
            <div
              key={faculty.id}
              className="group cse-card rounded-2xl overflow-hidden flex flex-col reveal"
            >
              {/* Portrait */}
              <div className="relative">
                <PlaceholderImage
                  label="Faculty Portrait"
                  aspectRatio="4/3"
                  hint="Replace with /facultypng/[name].jpg"
                  accent="gold"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-navy-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <a
                    href={`mailto:${faculty.email}`}
                    className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-gold-500 hover:border-gold-500 transition-all"
                    aria-label={`Email ${faculty.name}`}
                  >
                    <Mail size={16} />
                  </a>
                  <Link
                    href={faculty.profileUrl}
                    className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-gold-500 hover:border-gold-500 transition-all"
                    aria-label={`View ${faculty.name}'s profile`}
                  >
                    <ExternalLink size={16} />
                  </Link>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col flex-1 gap-3">
                <div>
                  <h3 className="font-display font-bold text-navy-900 dark:text-white text-base leading-snug">
                    {faculty.name}
                  </h3>
                  <p className="text-xs text-gold-600 dark:text-gold-400 font-semibold mt-0.5">
                    {faculty.designation}
                  </p>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed flex-1">
                  {faculty.specialization}
                </p>

                {/* Research area badges */}
                <div className="flex flex-wrap gap-1.5">
                  {faculty.researchAreas.map((area) => (
                    <Badge key={area} variant="gold" size="sm">
                      {area}
                    </Badge>
                  ))}
                </div>

                {/* Highlight */}
                <p className="text-[11px] text-gray-400 dark:text-gray-500 italic border-t border-[var(--border-subtle)] pt-3 mt-auto">
                  {faculty.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center reveal">
          <Link
            href="/people/faculty"
            className="group inline-flex items-center gap-2 px-8 py-3.5 bg-navy-900 dark:bg-white/10 text-white rounded-xl font-semibold text-sm hover:bg-navy-800 dark:hover:bg-white/15 transition-all duration-300 hover:-translate-y-0.5 shadow-md"
          >
            View all faculty
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
