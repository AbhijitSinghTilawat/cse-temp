import type { Metadata } from "next";
import Hero from "./components/home/Hero";
import StatsBar from "./components/home/StatsBar";
import ResearchAreas from "./components/home/ResearchAreas";
import FacultySpotlight from "./components/home/FacultySpotlight";
import NewsEvents from "./components/home/NewsEvents";
import CTABanner from "./components/home/CTABanner";

export const metadata: Metadata = {
  title: "Home | CSE · IIT Indore",
  description:
    "Department of Computer Science & Engineering, IIT Indore — World-class research, education, and innovation at the frontiers of computation.",
};

export default function HomePage() {
  return (
    <>
      {/* ── 1. Hero ── */}
      <Hero />

      {/* ── 2. Stats Bar ── */}
      <StatsBar />

      {/* ── 3. Research Areas ── */}
      <ResearchAreas />

      {/* ── 4. Faculty Spotlight ── */}
      <FacultySpotlight />

      {/* ── 5. News & Events ── */}
      <NewsEvents />

      {/* ── 6. CTA Banner ── */}
      <CTABanner />
    </>
  );
}
