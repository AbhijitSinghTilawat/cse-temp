"use client";

import { useState } from "react";
import { ChevronDown, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/app/components/ui/PageHeader";
import SectionHeader from "@/app/components/ui/SectionHeader";
import Badge from "@/app/components/ui/Badge";

/* ──────────────────────────────────────
   RESEARCH GROUPS
   Replace member names and area descriptions
   with actual data from your lib/content.tsx
──────────────────────────────────────── */
const RESEARCH_GROUPS = [
  {
    id: "algorithms",
    title: "Algorithms & Theoretical Computer Science",
    emoji: "📐",
    description:
      "Placeholder: Describe the algorithmic research focus — e.g., parameterized algorithms, approximation, graph algorithms, computational complexity, and algebraic computation.",
    members: [
      { name: "Dr. Faculty Name 1", areas: "Research Area 1, Area 2 — Replace" },
      { name: "Dr. Faculty Name 2", areas: "Research Area 3, Area 4 — Replace" },
      { name: "Dr. Faculty Name 3", areas: "Research Area 5 — Replace" },
    ],
    tags: ["Graph Theory", "Complexity", "Approximation", "Parameterized Algorithms"],
    color: "gold",
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    emoji: "🧠",
    description:
      "Placeholder: Describe AI/ML research — deep learning, reinforcement learning, NLP, computer vision applications, large language models, and AI for healthcare/bioinformatics.",
    members: [
      { name: "Dr. Faculty Name 1", areas: "Deep Learning, NLP — Replace" },
      { name: "Professor Name 2", areas: "ML, Big Data, Soft Computing — Replace" },
      { name: "Dr. Faculty Name 3", areas: "LLMs, Text Mining — Replace" },
      { name: "Dr. Faculty Name 4", areas: "Computer Vision, Robotics — Replace" },
    ],
    tags: ["Deep Learning", "NLP", "LLMs", "Bioinformatics"],
    color: "teal",
  },
  {
    id: "security",
    title: "Cybersecurity & Privacy",
    emoji: "🔒",
    description:
      "Placeholder: Describe security research — cryptography, network security, privacy-preserving computation, secure protocols, intrusion detection, and digital forensics.",
    members: [
      { name: "Dr. Faculty Name 1", areas: "Cryptography, Network Security — Replace" },
      { name: "Dr. Faculty Name 2", areas: "Privacy, Access Control — Replace" },
    ],
    tags: ["Cryptography", "Network Security", "Privacy", "Forensics"],
    color: "gold",
  },
  {
    id: "vision",
    title: "Computer Vision & Robotics",
    emoji: "👁️",
    description:
      "Placeholder: Describe vision and robotics research — 3D reconstruction, autonomous systems, medical imaging, scene understanding, and human-robot interaction.",
    members: [
      { name: "Dr. Faculty Name 1", areas: "3D Vision, Medical Imaging — Replace" },
      { name: "Dr. Faculty Name 2", areas: "Autonomous Systems, HRI — Replace" },
    ],
    tags: ["Image Processing", "3D Vision", "Robotics", "Medical Imaging"],
    color: "teal",
  },
  {
    id: "data",
    title: "Big Data Analytics & Generative AI",
    emoji: "📊",
    description:
      "Placeholder: Describe big data and generative AI research — large-scale data mining, knowledge graphs, LLMs, generative models, and data-driven intelligence.",
    members: [
      { name: "Professor Name 1", areas: "Big Data, Data Mining — Replace" },
      { name: "Dr. Faculty Name 2", areas: "LLMs, Social Network Analysis — Replace" },
      { name: "Professor Name 3", areas: "ML, Deep Learning — Replace" },
    ],
    tags: ["LLMs", "Data Mining", "Knowledge Graphs", "Soft Computing"],
    color: "gold",
  },
  {
    id: "cps",
    title: "Cyber-Physical Systems & Embedded Systems",
    emoji: "⚙️",
    description:
      "Placeholder: Describe CPS and embedded systems research — IoT architectures, real-time operating systems, digital chip design, VLSI, and smart infrastructure.",
    members: [
      { name: "Dr. Faculty Name 1", areas: "IoT, Embedded Systems — Replace" },
      { name: "Dr. Faculty Name 2", areas: "VLSI, Digital Chip Design — Replace" },
    ],
    tags: ["IoT", "VLSI", "Real-Time Systems", "Embedded AI"],
    color: "teal",
  },
  {
    id: "networks",
    title: "Networks & Distributed Systems",
    emoji: "🌐",
    description:
      "Placeholder: Describe networking research — software-defined networking, edge computing, distributed algorithms, cloud infrastructure, and wireless systems.",
    members: [
      { name: "Dr. Faculty Name 1", areas: "SDN, Cloud Computing — Replace" },
      { name: "Dr. Faculty Name 2", areas: "Wireless Networks, Edge Computing — Replace" },
    ],
    tags: ["SDN", "Cloud Computing", "Edge AI", "Distributed Systems"],
    color: "gold",
  },
  {
    id: "hci",
    title: "Human-Computer Interaction",
    emoji: "🖥️",
    description:
      "Placeholder: Describe HCI research — user experience design, accessible computing, affective computing, virtual reality, and human-centered AI.",
    members: [
      { name: "Dr. Faculty Name 1", areas: "UX, Accessible Computing — Replace" },
    ],
    tags: ["UX Research", "Accessibility", "VR/AR", "Affective Computing"],
    color: "teal",
  },
  {
    id: "bioinformatics",
    title: "Bioinformatics & Health Informatics",
    emoji: "🧬",
    description:
      "Placeholder: Describe bioinformatics and health informatics research — computational biology, genomics, drug discovery, and AI for clinical decision support.",
    members: [
      { name: "Dr. Faculty Name 1", areas: "Computational Biology, Genomics — Replace" },
      { name: "Professor Name 2", areas: "Health Informatics, Clinical AI — Replace" },
    ],
    tags: ["Genomics", "Drug Discovery", "Clinical AI", "Health Data"],
    color: "gold",
  },
];

function ResearchGroupCard({ group }: { group: typeof RESEARCH_GROUPS[0] }) {
  const [expanded, setExpanded] = useState(false);
  const isGold = group.color === "gold";

  return (
    <div
      id={group.id}
      className={`cse-card rounded-2xl overflow-hidden border-l-4 ${
        isGold ? "border-l-gold-500" : "border-l-tech-400"
      }`}
    >
      {/* Header */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full text-left p-6 md:p-8 flex items-start justify-between gap-4 hover:bg-[var(--bg-subtle)] dark:hover:bg-navy-800 transition-colors"
      >
        <div className="flex items-start gap-4">
          <span className="text-3xl flex-shrink-0">{group.emoji}</span>
          <div>
            <h2 className="font-display font-bold text-lg text-navy-900 dark:text-white mb-2">
              {group.title}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {group.tags.map((tag) => (
                <Badge key={tag} variant={isGold ? "gold" : "teal"} size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <ChevronDown
          size={20}
          className={`flex-shrink-0 text-gray-400 transition-transform duration-300 mt-1 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-6 md:px-8 pb-6 md:pb-8 space-y-6 border-t border-[var(--border-subtle)]">
          {/* Description */}
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed pt-4 italic">
            {group.description}
          </p>

          {/* Members */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Users size={14} className={isGold ? "text-gold-500" : "text-tech-400"} />
              <h3 className="font-semibold text-sm text-navy-900 dark:text-white">Faculty Members</h3>
              <span className="text-xs text-gray-400 font-mono">({group.members.length})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {group.members.map((member) => (
                <div key={member.name} className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] dark:bg-navy-800 p-4 hover:border-gold-500/30 transition-colors">
                  <p className="font-semibold text-sm text-navy-900 dark:text-white italic mb-1">
                    {member.name}
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed italic">
                    {member.areas}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/people/faculty"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              isGold
                ? "text-gold-600 dark:text-gold-400 hover:text-gold-500"
                : "text-tech-500 dark:text-tech-400 hover:text-tech-300"
            }`}
          >
            View faculty profiles <ArrowRight size={12} />
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ResearchAreasPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Research Areas"
        subtitle="Our department covers nine broad research themes with faculty pursuing both fundamental and applied research across computation, AI, systems, and interdisciplinary fields."
        breadcrumbs={[{ label: "Research" }, { label: "Areas" }]}
      />

      <div className="bg-[var(--bg-page)] py-16 md:py-24">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12 space-y-12">

          {/* Jump links */}
          <div className="flex flex-wrap gap-2">
            {RESEARCH_GROUPS.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="px-3 py-1.5 text-xs font-semibold rounded-full border border-[var(--border-default)] text-[var(--text-muted)] hover:border-gold-500/40 hover:text-gold-600 dark:hover:text-gold-400 transition-all"
              >
                {g.emoji} {g.title.split("&")[0].trim()}
              </a>
            ))}
          </div>

          {/* Research group cards */}
          <div className="space-y-4">
            {RESEARCH_GROUPS.map((group) => (
              <ResearchGroupCard key={group.id} group={group} />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
