import Link from "next/link";
import { ArrowRight, GraduationCap, FlaskConical, Handshake } from "lucide-react";

const CTAITEMS = [
  {
    icon: GraduationCap,
    eyebrow: "Admissions",
    title: "Join Our Graduate Programs",
    description:
      "Applications open for MTech, MS (Research), and PhD programs. Join a department that has shaped leaders in academia and industry.",
    cta: "Explore Programs",
    href: "/join/phd",
    accent: "gold",
  },
  {
    icon: FlaskConical,
    eyebrow: "Research",
    title: "Collaborate on Research",
    description:
      "We welcome joint projects, sponsored research, and visiting researcher arrangements with institutions worldwide.",
    cta: "Research Partnerships",
    href: "/research",
    accent: "teal",
  },
  {
    icon: Handshake,
    eyebrow: "Industry",
    title: "Industry Engagement",
    description:
      "Connect with our students and faculty through internships, recruitment drives, funded projects, and CSR initiatives.",
    cta: "Get Involved",
    href: "/about/contact",
    accent: "gold",
  },
];

export default function CTABanner() {
  return (
    <section
      className="bg-navy-900 dark:bg-navy-950 py-20 md:py-24 border-t border-white/5"
      aria-label="Calls to action"
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
        {/* Top label */}
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs font-semibold uppercase tracking-widest mb-4">
            Get Involved
          </div>
          <h2 className="font-display font-bold text-display-md text-white">
            Your Next Step Starts Here
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CTAITEMS.map(({ icon: Icon, eyebrow, title, description, cta, href, accent }) => (
            <div
              key={title}
              className={`group relative rounded-2xl p-8 border overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                accent === "gold"
                  ? "border-gold-500/20 hover:border-gold-500/40 bg-gold-500/5 hover:bg-gold-500/8"
                  : "border-tech-500/20 hover:border-tech-500/40 bg-tech-500/5 hover:bg-tech-500/8"
              }`}
            >
              {/* Background glow */}
              <div
                className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  accent === "gold" ? "bg-gold-500/10" : "bg-tech-500/10"
                }`}
              />

              <div className="relative z-10 flex flex-col gap-5 h-full">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                    accent === "gold"
                      ? "bg-gold-500/15 border-gold-500/30"
                      : "bg-tech-500/15 border-tech-500/30"
                  }`}
                >
                  <Icon
                    size={22}
                    className={accent === "gold" ? "text-gold-400" : "text-tech-400"}
                  />
                </div>

                {/* Text */}
                <div className="flex-1">
                  <p
                    className={`text-xs font-bold uppercase tracking-widest mb-2 ${
                      accent === "gold" ? "text-gold-500/70" : "text-tech-400/70"
                    }`}
                  >
                    {eyebrow}
                  </p>
                  <h3 className="font-display font-bold text-xl text-white mb-3 leading-snug">
                    {title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">{description}</p>
                </div>

                {/* CTA */}
                <Link
                  href={href}
                  className={`group/btn inline-flex items-center gap-2 text-sm font-semibold mt-auto transition-colors ${
                    accent === "gold"
                      ? "text-gold-400 hover:text-gold-300"
                      : "text-tech-400 hover:text-tech-300"
                  }`}
                >
                  {cta}
                  <ArrowRight
                    size={14}
                    className="group-hover/btn:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
