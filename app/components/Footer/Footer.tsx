import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink, ArrowRight } from "lucide-react";

const QUICK_LINKS = [
  { label: "Faculty", href: "/people/faculty" },
  { label: "Research Areas", href: "/research/areas" },
  { label: "PhD Admissions", href: "/join/phd" },
  { label: "MTech Admissions", href: "/join/mtech" },
  { label: "Course Catalog", href: "/teaching/courses" },
  { label: "Contact Us", href: "/about/contact" },
];

const PROGRAMS = [
  { label: "B.Tech in CSE", href: "/programs/btech" },
  { label: "M.Tech in CSE", href: "/programs/mtech" },
  { label: "MS (Research)", href: "/programs/ms" },
  { label: "Ph.D. Program", href: "/programs/phd" },
  { label: "Moodle LMS", href: "https://lms.iiti.ac.in/", external: true },
];

const RESEARCH_LINKS = [
  { label: "AI & Machine Learning", href: "/research/areas#ai-ml" },
  { label: "Algorithms & Theory", href: "/research/areas#algorithms" },
  { label: "Cybersecurity", href: "/research/areas#security" },
  { label: "Computer Vision", href: "/research/areas#vision" },
  { label: "Big Data Analytics", href: "/research/areas#data" },
  { label: "Publications", href: "/research/publications/journal" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-navy-900 dark:bg-navy-950 text-white border-t border-white/5"
      aria-label="Site footer"
    >
      {/* Dot pattern */}
      <div
        className="absolute pointer-events-none opacity-30"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          inset: 0,
          position: "absolute",
        }}
      />

      <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 md:py-18 border-b border-white/8">

          {/* Column 1: Identity + Contact */}
          <div className="space-y-6">
            {/* Logo mark */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                {/* Replace with: <Image src="/png/cselogo.png" alt="CSE Logo" width={40} height={40} /> */}
                <span className="text-gold-400 font-display font-bold text-sm">CSE</span>
              </div>
              <div>
                <p className="font-display font-semibold text-white text-sm leading-tight">
                  Computer Science<br />&amp; Engineering
                </p>
                <p className="text-xs text-gold-400 mt-0.5">IIT Indore</p>
              </div>
            </div>

            {/* Contact info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-gold-400 mt-0.5 flex-shrink-0" />
                <address className="not-italic text-white/50 leading-relaxed text-xs">
                  Department of CSE, IIT Indore<br />
                  Khandwa Road, Simrol<br />
                  Indore, MP 453552, India
                  <br />
                  <span className="italic text-white/30">← Replace with actual address</span>
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={14} className="text-gold-400 flex-shrink-0" />
                <a
                  href="tel:+917316603503"
                  className="text-white/50 hover:text-white text-xs transition-colors"
                >
                  +91 731 660 [XXXX] {/* Replace with real number */}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={14} className="text-gold-400 flex-shrink-0" />
                <a
                  href="mailto:cseoffice@iiti.ac.in"
                  className="text-white/50 hover:text-white text-xs transition-colors"
                >
                  cseoffice@iiti.ac.in {/* Replace with real email */}
                </a>
              </div>
            </div>

            {/* External link */}
            <a
              href="https://www.iiti.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Visit IIT Indore <ExternalLink size={11} />
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6 pb-2 border-b border-gold-500/25 text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-2.5 text-xs text-white/50 hover:text-white transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500/40 group-hover:bg-gold-400 transition-colors flex-shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6 pb-2 border-b border-tech-500/25 text-sm">
              Academic Programs
            </h4>
            <ul className="space-y-2.5">
              {PROGRAMS.map(({ label, href, external }) => (
                <li key={href}>
                  <Link
                    href={href}
                    target={external ? "_blank" : "_self"}
                    rel={external ? "noopener noreferrer" : ""}
                    className="group flex items-center gap-2 text-xs text-white/50 hover:text-white transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-tech-500/40 group-hover:bg-tech-400 transition-colors flex-shrink-0" />
                    {label}
                    {external && <ExternalLink size={9} className="opacity-40" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Research + Newsletter */}
          <div className="space-y-8">
            <div>
              <h4 className="font-display font-semibold text-white mb-6 pb-2 border-b border-gold-500/25 text-sm">
                Research
              </h4>
              <ul className="space-y-2.5">
                {RESEARCH_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center gap-2.5 text-xs text-white/50 hover:text-white transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-gold-500/40 group-hover:bg-gold-400 transition-colors flex-shrink-0" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter placeholder */}
            <div className="rounded-xl border border-white/8 bg-white/3 p-4">
              <p className="text-xs font-semibold text-white/70 mb-1">Stay Updated</p>
              <p className="text-[11px] text-white/35 mb-3 leading-relaxed">
                Get research updates and news. Replace this with a real newsletter form.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-white/8 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/25 focus:outline-none focus:border-gold-500/50 transition-colors"
                />
                <button className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center hover:bg-gold-400 transition-colors flex-shrink-0">
                  <ArrowRight size={14} className="text-navy-900" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/30 text-center sm:text-left">
            &copy; {year} Department of Computer Science &amp; Engineering,{" "}
            <span className="text-gold-500/60">IIT Indore</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-[11px] text-white/25">
            <Link href="/about/department" className="hover:text-white/50 transition-colors">
              About
            </Link>
            <span>·</span>
            <Link href="/about/contact" className="hover:text-white/50 transition-colors">
              Contact
            </Link>
            <span>·</span>
            <span>An Institute of National Importance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
