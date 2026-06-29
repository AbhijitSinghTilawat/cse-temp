"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  Brain,
  Code2,
  Shield,
  Eye,
  Database,
  Network,
  ArrowRight,
} from "lucide-react";
import SectionHeader from "../ui/SectionHeader";

const AREAS = [
  {
    icon: Brain,
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Deep learning, reinforcement learning, and AI applied to healthcare, language, and perception. Placeholder: replace with your active lab research description.",
    tags: ["Deep Learning", "NLP", "Computer Vision"],
    href: "/research/areas#ai-ml",
    accent: "gold",
  },
  {
    icon: Code2,
    title: "Algorithms & Theoretical CS",
    description:
      "Graph theory, complexity, parameterized algorithms, and algebraic computation. Placeholder: describe your theoretical research focus here.",
    tags: ["Graph Theory", "Complexity", "Approximation"],
    href: "/research/areas#algorithms",
    accent: "teal",
  },
  {
    icon: Shield,
    title: "Cybersecurity & Privacy",
    description:
      "Network security, cryptography, and privacy-preserving systems. Placeholder: replace with your security lab's current projects.",
    tags: ["Cryptography", "Network Security", "Privacy"],
    href: "/research/areas#security",
    accent: "gold",
  },
  {
    icon: Eye,
    title: "Computer Vision & Robotics",
    description:
      "Visual perception, 3D reconstruction, autonomous systems, and human-robot interaction. Placeholder: insert your vision lab highlights here.",
    tags: ["Image Processing", "3D Vision", "Robotics"],
    href: "/research/areas#vision",
    accent: "teal",
  },
  {
    icon: Database,
    title: "Big Data Analytics & Generative AI",
    description:
      "Large-scale data processing, LLMs, data mining, and generative models. Placeholder: highlight your big-data research projects here.",
    tags: ["LLMs", "Data Mining", "Soft Computing"],
    href: "/research/areas#data",
    accent: "gold",
  },
  {
    icon: Network,
    title: "Cyber-Physical & Embedded Systems",
    description:
      "IoT, embedded computing, real-time systems, and smart infrastructure. Placeholder: insert your CPS lab description and active projects.",
    tags: ["IoT", "VLSI", "Real-Time Systems"],
    href: "/research/areas#cps",
    accent: "teal",
  },
];

export default function ResearchAreas() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="py-20 md:py-28 bg-[var(--bg-page)]"
      aria-label="Research areas"
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
        {/* Header */}
        <div className="mb-14 reveal" ref={ref}>
          <SectionHeader
            eyebrow="Research"
            title="Areas of Expertise"
            subtitle="Our faculty conduct groundbreaking research across nine distinct domains, with collaborations spanning industry partners and international universities."
            align="center"
          />
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children"
          ref={ref}
        >
          {AREAS.map(({ icon: Icon, title, description, tags, href, accent }) => (
            <Link
              key={title}
              href={href}
              className="group cse-card rounded-2xl p-6 md:p-8 flex flex-col gap-4 reveal"
            >
              {/* Icon */}
              <div
                className={`research-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  accent === "gold"
                    ? "bg-gold-500/10 border border-gold-500/25"
                    : "bg-tech-500/10 border border-tech-500/25"
                }`}
              >
                <Icon
                  size={22}
                  className={accent === "gold" ? "text-gold-500" : "text-tech-400"}
                />
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="font-display font-semibold text-lg text-navy-900 dark:text-white leading-snug mb-2 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
                  {title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      accent === "gold"
                        ? "bg-gold-500/10 text-gold-600 dark:text-gold-400 border border-gold-500/20"
                        : "bg-tech-500/10 text-tech-600 dark:text-tech-400 border border-tech-500/20"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div
                className={`flex items-center gap-1.5 text-xs font-semibold transition-colors duration-200 ${
                  accent === "gold"
                    ? "text-gold-600 dark:text-gold-400 group-hover:text-gold-500"
                    : "text-tech-500 dark:text-tech-400 group-hover:text-tech-300"
                }`}
              >
                Learn more
                <ArrowRight
                  size={13}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-12 text-center reveal">
          <Link
            href="/research/areas"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-500/40 text-gold-600 dark:text-gold-400 font-semibold text-sm hover:bg-gold-500/8 transition-all duration-300 hover:-translate-y-0.5"
          >
            View all research areas
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
