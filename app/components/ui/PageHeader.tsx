import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

/**
 * PageHeader — the dark-navy banner used at the top of every inner page.
 * Consistent across the site; swap title/subtitle/breadcrumbs per page.
 */
export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative bg-navy-900 dark:bg-navy-950 py-16 md:py-20 overflow-hidden">
      {/* Background dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gold-500/5 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-white/35 mb-6 flex-wrap"
          >
            <Link href="/" className="hover:text-white/60 transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight size={11} className="opacity-40" />
                {crumb.href && i < breadcrumbs.length - 1 ? (
                  <Link href={crumb.href} className="hover:text-white/60 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/60">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Eyebrow */}
        {eyebrow && (
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-0.5 bg-gold-500" />
            <span className="text-gold-400 text-xs font-bold tracking-[0.2em] uppercase">
              {eyebrow}
            </span>
          </div>
        )}

        {/* Title */}
        <h1 className="font-display font-bold text-display-lg text-white mb-4 max-w-3xl leading-tight">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-base md:text-lg text-white/55 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* Optional children (e.g. filter tabs, CTA button) */}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
