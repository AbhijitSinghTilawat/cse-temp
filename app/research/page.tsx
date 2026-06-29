import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, Trophy, FileText } from "lucide-react";
import PageHeader from "@/app/components/ui/PageHeader";
import SectionHeader from "@/app/components/ui/SectionHeader";
import PlaceholderImage from "@/app/components/ui/PlaceholderImage";
import Badge from "@/app/components/ui/Badge";

export const metadata: Metadata = {
  title: "Research",
};

/* ── Placeholder research projects ── */
const FEATURED_PROJECTS = [
  {
    id: 1,
    title: "Research Project Title — Replace with Actual Project",
    pi: "Principal Investigator: Dr. Faculty Name",
    funding: "Funding Agency: [DST / SERB / DRDO / Industry Partner] — Replace",
    amount: "₹XX Lakhs — Replace with actual grant amount",
    duration: "20XX–20XX",
    description:
      "Brief description of the project goals and expected outcomes. Replace this placeholder with 2–3 sentences about the actual research focus, problem statement, and impact.",
    areas: ["AI/ML", "Algorithms"],
    status: "Active",
  },
  {
    id: 2,
    title: "Sponsored Project Title — Replace with Actual Project",
    pi: "Principal Investigator: Dr. Faculty Name",
    funding: "Funding Agency: [MHRD / NRF / CSIR] — Replace",
    amount: "₹XX Lakhs — Replace",
    duration: "20XX–20XX",
    description:
      "Replace with the actual sponsored project description. Include the funding source, research area, collaborating institutions, and expected deliverables.",
    areas: ["Security", "Networks"],
    status: "Active",
  },
  {
    id: 3,
    title: "Collaborative Research Project — Replace",
    pi: "Principal Investigator: Professor Name",
    funding: "International Collaboration / [Agency] — Replace",
    amount: "₹XX Lakhs — Replace",
    duration: "20XX–20XX",
    description:
      "Replace with an actual collaborative research project. Mention the partner university or industry organization and the nature of the collaboration.",
    areas: ["Vision", "Robotics"],
    status: "Completed",
  },
];

/* ── Placeholder publications ── */
const RECENT_PUBLICATIONS = [
  {
    type: "Journal",
    title: "Paper Title — Replace with Actual Publication Title",
    authors: "Author Name, Co-Author Name, et al.",
    venue: "Journal of [Field], Vol. XX, Issue XX, 20XX — Replace",
    doi: "#",
  },
  {
    type: "Conference",
    title: "Conference Paper Title — Replace with Actual Title",
    authors: "Author Name, Co-Author Name, et al.",
    venue: "[Conference Name (ABBRV 20XX)] — Replace with actual conference",
    doi: "#",
  },
  {
    type: "Journal",
    title: "Research Article Title — Replace with Actual Title",
    authors: "Author Name et al.",
    venue: "IEEE Transactions on [Area], 20XX — Replace",
    doi: "#",
  },
  {
    type: "Patent",
    title: "Patent Title — Replace with Actual Patent",
    authors: "Inventor Name, Co-Inventor Name",
    venue: "Patent No. [XXXXXXXX], Granted 20XX — Replace",
    doi: "#",
  },
];

const PUB_TYPE_STYLES: Record<string, string> = {
  Journal: "bg-gold-500/10 text-gold-600 dark:text-gold-400 border-gold-500/20",
  Conference: "bg-tech-500/10 text-tech-500 dark:text-tech-400 border-tech-500/20",
  Patent: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
};

/* ── Research stats ── */
const STATS = [
  { value: "500+", label: "Total Publications", icon: BookOpen },
  { value: "25+", label: "Sponsored Projects", icon: FlaskConical },
  { value: "15+", label: "Patents Granted", icon: Trophy },
  { value: "₹X Cr+", label: "Research Funding", icon: FileText },
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Pushing the Boundaries of Computation"
        subtitle="Our faculty lead high-impact research funded by DST, SERB, DRDO, MeitY, and international agencies — contributing to both fundamental science and applied innovation."
        breadcrumbs={[{ label: "Research" }]}
      />

      <div className="bg-[var(--bg-page)]">

        {/* ── Research Stats ── */}
        <section className="py-14 bg-[var(--bg-subtle)] dark:bg-navy-800 border-b border-[var(--border-default)]">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {STATS.map(({ value, label, icon: Icon }) => (
                <div key={label} className="text-center flex flex-col items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                    <Icon size={20} className="text-gold-500" />
                  </div>
                  <div className="text-3xl font-bold font-mono text-navy-900 dark:text-white">
                    {value}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Projects ── */}
        <section className="py-20 md:py-24">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="flex items-start justify-between flex-wrap gap-4 mb-12">
              <SectionHeader
                eyebrow="Sponsored Projects"
                title="Featured Research Projects"
                align="left"
              />
              <Link
                href="/research/sponsored-projects/research"
                className="flex-shrink-0 flex items-center gap-1.5 text-sm font-semibold text-gold-600 dark:text-gold-400 hover:text-gold-500 transition-colors"
              >
                All projects <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FEATURED_PROJECTS.map((project) => (
                <div key={project.id} className="cse-card rounded-2xl p-6 flex flex-col gap-4">
                  {/* Status + Areas */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.areas.map((a) => (
                        <Badge key={a} variant="teal" size="sm">{a}</Badge>
                      ))}
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        project.status === "Active"
                          ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-500 border border-gray-200 dark:border-gray-700"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-base text-navy-900 dark:text-white leading-snug">
                    {project.title}
                  </h3>

                  {/* Details */}
                  <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
                    <p className="italic">{project.pi}</p>
                    <p>{project.funding}</p>
                    <p className="flex items-center gap-3">
                      <span className="font-mono text-gold-600 dark:text-gold-400">{project.amount}</span>
                      <span className="text-gray-300 dark:text-gray-600">·</span>
                      <span>{project.duration}</span>
                    </p>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Research Labs ── */}
        <section className="py-20 bg-[var(--bg-subtle)] dark:bg-navy-800">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="mb-12">
              <SectionHeader
                eyebrow="Facilities"
                title="Research Labs &amp; Centers"
                subtitle="State-of-the-art laboratories supporting cutting-edge research across all our focus areas."
                align="center"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="cse-card rounded-2xl overflow-hidden group">
                  <PlaceholderImage
                    label={`Lab ${i + 1} Photo`}
                    aspectRatio="16/9"
                    hint={`Replace with photo of [Lab Name] — 800×450 px`}
                    accent={i % 2 === 0 ? "gold" : "teal"}
                  />
                  <div className="p-5">
                    <h3 className="font-display font-bold text-sm text-navy-900 dark:text-white mb-1">
                      [Lab Name {i + 1}] — Replace with Real Lab
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed italic">
                      Replace with lab description: research focus, key equipment, faculty leads, and ongoing projects.
                    </p>
                    <Link
                      href="/about/facilities"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gold-600 dark:text-gold-400 hover:text-gold-500 transition-colors"
                    >
                      Learn more <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Recent Publications ── */}
        <section className="py-20 md:py-24 bg-[var(--bg-page)]">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="flex items-start justify-between flex-wrap gap-4 mb-12">
              <SectionHeader
                eyebrow="Publications"
                title="Recent Research Output"
                align="left"
              />
              <div className="flex gap-3 flex-wrap">
                {["Journal", "Conference", "Patents", "Books"].map((t) => (
                  <Link
                    key={t}
                    href={`/research/publications/${t.toLowerCase()}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[var(--border-default)] text-[var(--text-muted)] hover:border-gold-500/40 hover:text-gold-600 dark:hover:text-gold-400 transition-all"
                  >
                    {t}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {RECENT_PUBLICATIONS.map((pub, i) => (
                <div key={i} className="cse-card rounded-xl p-5 flex gap-4 items-start">
                  <span
                    className={`flex-shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border mt-0.5 ${
                      PUB_TYPE_STYLES[pub.type] || "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                  >
                    {pub.type}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-navy-900 dark:text-white leading-snug mb-1">
                      {pub.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5 italic">
                      {pub.authors}
                    </p>
                    <p className="text-xs text-gray-400">{pub.venue}</p>
                  </div>
                  <a
                    href={pub.doi}
                    className="flex-shrink-0 text-xs text-gold-600 dark:text-gold-400 hover:text-gold-500 font-semibold flex items-center gap-1 mt-1"
                  >
                    DOI <ArrowRight size={11} />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/research/publications/journal"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold-500/40 text-gold-600 dark:text-gold-400 rounded-xl font-semibold text-sm hover:bg-gold-500/8 transition-all hover:-translate-y-0.5"
              >
                Browse all publications <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
