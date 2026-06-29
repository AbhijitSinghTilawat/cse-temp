import type { Metadata } from "next";
import { CheckCircle2, Target, Eye, History } from "lucide-react";
import PageHeader from "@/app/components/ui/PageHeader";
import SectionHeader from "@/app/components/ui/SectionHeader";
import PlaceholderImage from "@/app/components/ui/PlaceholderImage";

export const metadata: Metadata = {
  title: "About the Department",
};

/* ── Milestone timeline — replace years, events, descriptions ── */
const TIMELINE = [
  {
    year: "2009",
    title: "Department Established",
    description:
      "The Department of CSE was founded as part of IIT Indore's inaugural academic programs. Replace with actual founding details.",
  },
  {
    year: "2012",
    title: "First PhD Batch Graduates",
    description:
      "Placeholder: Add the actual milestone — number of graduates, notable alumni, key research breakthroughs.",
  },
  {
    year: "2015",
    title: "Research Partnerships Formed",
    description:
      "Placeholder: Describe collaborations with industry or international universities. Replace with real agreements.",
  },
  {
    year: "2018",
    title: "New Research Labs Inaugurated",
    description:
      "Placeholder: Name the labs, equipment funded, and the research programs that opened. Replace entirely.",
  },
  {
    year: "2020",
    title: "National Rankings Recognition",
    description:
      "Placeholder: Add NIRF rank, QS subject ranking, or any national/international ranking achieved.",
  },
  {
    year: "2023",
    title: "MTech Program Launched",
    description:
      "The department introduced its M.Tech. program, expanding graduate education offerings. Replace with actual program details.",
  },
];

/* ── Values / pillars ── */
const PILLARS = [
  { icon: "🔬", title: "Research Excellence", description: "Placeholder: Describe research culture, publication impact, funded projects." },
  { icon: "🎓", title: "Teaching Quality", description: "Placeholder: Describe pedagogical approach, student-to-faculty ratio, mentorship." },
  { icon: "🤝", title: "Industry Connect", description: "Placeholder: List industry partners, placement statistics, collaborative programs." },
  { icon: "🌍", title: "Global Collaboration", description: "Placeholder: International partnerships, faculty exchanges, visiting professors." },
];

export default function AboutDepartmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Department of CSE"
        subtitle="Established in 2009, we have grown into a vibrant academic community dedicated to advancing computer science through research, education, and innovation."
        breadcrumbs={[{ label: "About" }, { label: "Department" }]}
      />

      <div className="bg-[var(--bg-page)]">

        {/* ── Overview ── */}
        <section className="py-20 md:py-24">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
              {/* Text */}
              <div className="space-y-6">
                <SectionHeader
                  eyebrow="Overview"
                  title="About CSE at IIT Indore"
                  align="left"
                />
                <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                  <p>
                    The Department of Computer Science and Engineering (CSE) was established in July 2009.
                    The department offers Bachelor of Technology (B.Tech.), Master of Science (M.S.) by
                    Research, Master of Technology (M.Tech.) and Doctor of Philosophy (Ph.D.) programmes.
                  </p>
                  <p>
                    <strong className="text-gray-800 dark:text-gray-200">Replace this paragraph</strong>{" "}
                    with an accurate description of the department's unique strengths, research culture,
                    faculty accomplishments, and student life.
                  </p>
                  <p>
                    The department benefits from Indore's location as a rapidly growing IT hub in central
                    India, with industry partners including CSC, Impetus, TCS, Infosys, and others.
                    Replace with current industry partnerships and actual statistics.
                  </p>
                </div>

                {/* Placeholder checklist */}
                <ul className="space-y-3 pt-2">
                  {[
                    "Replace: Key departmental achievement #1",
                    "Replace: Notable research milestone",
                    "Replace: Ranking or accreditation",
                    "Replace: Number of Ph.D. scholars graduated",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle2 size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                      <span className="italic opacity-70">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image */}
              <div>
                <PlaceholderImage
                  label="Department Building / Campus Photo"
                  aspectRatio="4/3"
                  hint="Replace: 800×600 px campus or building photo"
                  accent="gold"
                  className="rounded-2xl"
                />
                <p className="text-xs text-gray-400 text-center mt-2 italic">
                  ← Replace with an actual photo of the CSE building or department
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Vision & Mission ── */}
        <section className="py-20 bg-[var(--bg-subtle)] dark:bg-navy-800">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="text-center mb-14">
              <SectionHeader
                eyebrow="Philosophy"
                title="Vision &amp; Mission"
                align="center"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Vision */}
              <div className="cse-card rounded-2xl p-8 md:p-10 flex flex-col gap-6">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/25 flex items-center justify-center">
                  <Eye size={22} className="text-gold-500" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-navy-900 dark:text-white mb-3">
                    Vision
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    The Department of Computer Science and Engineering aspires to be a leader in
                    fundamental and applied research on cutting-edge technologies. It aims to become a
                    top destination for knowledge dissemination in its field.
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-sm mt-4 italic border-l-2 border-gold-500/30 pl-3">
                    Replace with the actual official vision statement from the department.
                  </p>
                </div>
              </div>

              {/* Mission */}
              <div className="cse-card rounded-2xl p-8 md:p-10 flex flex-col gap-6">
                <div className="w-12 h-12 rounded-xl bg-tech-500/10 border border-tech-500/25 flex items-center justify-center">
                  <Target size={22} className="text-tech-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-navy-900 dark:text-white mb-3">
                    Mission
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    To stay ahead of the curve in the use and dissemination of knowledge on evolving
                    technologies, while nurturing a generation of problem-solvers, innovators, and leaders
                    who can contribute meaningfully to society.
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-sm mt-4 italic border-l-2 border-tech-500/30 pl-3">
                    Replace with the actual official mission statement from the department.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Pillars ── */}
        <section className="py-20 md:py-24 bg-[var(--bg-page)]">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="text-center mb-14">
              <SectionHeader
                eyebrow="Core Pillars"
                title="What Defines Us"
                align="center"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PILLARS.map(({ icon, title, description }) => (
                <div key={title} className="cse-card rounded-2xl p-6 text-center flex flex-col items-center gap-4">
                  <div className="text-4xl">{icon}</div>
                  <h3 className="font-display font-bold text-base text-navy-900 dark:text-white">{title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed italic">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── History / Timeline ── */}
        <section className="py-20 bg-[var(--bg-subtle)] dark:bg-navy-800">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
            <div className="text-center mb-14">
              <SectionHeader
                eyebrow="History"
                title="Our Journey"
                subtitle="From a small founding cohort to a thriving research powerhouse — key milestones in our growth."
                align="center"
              />
            </div>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/50 via-gold-500/20 to-transparent -translate-x-1/2" />

              <div className="space-y-10">
                {TIMELINE.map((item, i) => (
                  <div
                    key={item.year}
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content box */}
                    <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                      <div className="cse-card rounded-xl p-5">
                        <span className="inline-block text-xs font-bold text-gold-500 font-mono mb-2 border border-gold-500/25 bg-gold-500/10 px-2 py-0.5 rounded-full">
                          {item.year}
                        </span>
                        <h3 className="font-display font-bold text-base text-navy-900 dark:text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed italic">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold-500 border-2 border-[var(--bg-page)] shadow-glow-gold mt-5" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
