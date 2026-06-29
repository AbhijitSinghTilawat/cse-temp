interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  titleClassName?: string;
  light?: boolean; // Use light text (for dark backgrounds)
}

/**
 * SectionHeader — consistent header with eyebrow label, display title, optional subtitle, and gold divider.
 *
 * Usage:
 *   <SectionHeader eyebrow="Faculty" title="Meet Our Team" subtitle="World-class researchers..." align="center" />
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  titleClassName = "",
  light = false,
}: SectionHeaderProps) {
  const alignClass = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  }[align];

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full border ${
            light
              ? "text-gold-300 border-gold-500/30 bg-gold-500/10"
              : "text-gold-600 dark:text-gold-400 border-gold-500/30 bg-gold-500/10"
          }`}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={`font-display font-bold leading-tight ${
          light
            ? "text-white"
            : "text-navy-900 dark:text-white"
        } ${titleClassName || "text-display-md"}`}
      >
        {title}
      </h2>

      <div
        className={`section-divider ${
          align === "center" ? "mx-auto" : align === "right" ? "ml-auto" : ""
        }`}
      />

      {subtitle && (
        <p
          className={`text-base md:text-lg leading-relaxed max-w-2xl ${
            light ? "text-white/65" : "text-gray-600 dark:text-gray-400"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
