import { ImageIcon } from "lucide-react";

interface PlaceholderImageProps {
  label?: string;
  aspectRatio?: string; // CSS aspect-ratio value, e.g. "16/9" or "1/1"
  className?: string;
  hint?: string; // What kind of image to insert
  accent?: "gold" | "teal" | "muted";
}

/**
 * PlaceholderImage
 *
 * Renders a visually consistent placeholder wherever a real image should go.
 * Replace the outer element with <Image src="..." ... /> when real assets are available.
 *
 * Props:
 *   label      – Category label shown in the center (e.g. "Faculty Portrait")
 *   aspectRatio – CSS aspect-ratio (default "4/3")
 *   className  – Additional classes on the container div
 *   hint       – Small helper text (e.g. "300 × 300 px recommended")
 *   accent     – Color accent: "gold" (default) | "teal" | "muted"
 */
export default function PlaceholderImage({
  label = "Image",
  aspectRatio = "4/3",
  className = "",
  hint,
  accent = "gold",
}: PlaceholderImageProps) {
  const accentColors = {
    gold: {
      border: "border-gold-500/30",
      icon: "text-gold-500/60",
      text: "text-gold-400",
      hint: "text-gold-500/50",
      bg: "from-navy-900 via-navy-800 to-navy-900",
    },
    teal: {
      border: "border-tech-500/30",
      icon: "text-tech-500/60",
      text: "text-tech-400",
      hint: "text-tech-500/50",
      bg: "from-navy-900 via-[#05202B] to-navy-900",
    },
    muted: {
      border: "border-warm-300/30",
      icon: "text-warm-300/40",
      text: "text-warm-300/60",
      hint: "text-warm-300/40",
      bg: "from-warm-100 via-warm-200 to-warm-100",
    },
  }[accent];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border ${accentColors.border} bg-gradient-to-br ${accentColors.bg} ${className}`}
      style={{ aspectRatio }}
    >
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Corner brackets */}
      <svg className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)]" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 12 L0 0 L12 0" fill="none" stroke="rgba(212,160,23,0.2)" strokeWidth="0.5" />
        <path d="M88 0 L100 0 L100 12" fill="none" stroke="rgba(212,160,23,0.2)" strokeWidth="0.5" />
        <path d="M0 88 L0 100 L12 100" fill="none" stroke="rgba(212,160,23,0.2)" strokeWidth="0.5" />
        <path d="M88 100 L100 100 L100 88" fill="none" stroke="rgba(212,160,23,0.2)" strokeWidth="0.5" />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <ImageIcon size={28} className={`${accentColors.icon} mb-1`} />
        <p className={`text-xs font-semibold uppercase tracking-widest ${accentColors.text}`}>
          {label}
        </p>
        <p className="text-[10px] text-white/25 font-mono">
          ← Replace with actual image →
        </p>
        {hint && (
          <p className={`text-[10px] mt-0.5 ${accentColors.hint}`}>{hint}</p>
        )}
      </div>
    </div>
  );
}
