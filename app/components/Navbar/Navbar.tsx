"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Search,
  ExternalLink,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../ThemeProvider";

/* ──────────────────────────────────────────
   TYPES
────────────────────────────────────────── */
interface NavSubItem {
  name: string;
  href?: string;
  subItems?: NavSubItem[];
}

interface NavItem {
  name: string;
  href: string;
  children?: NavSubItem[];
}

/* ──────────────────────────────────────────
   NAV TREE
────────────────────────────────────────── */
const navTree: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "About",
    href: "#",
    children: [
      { name: "Department Overview", href: "/about/department" },
      { name: "Administration", href: "/about/administration" },
      { name: "Facilities & Labs", href: "/about/facilities" },
      { name: "Achievements", href: "/about/achievements" },
      { name: "About Indore", href: "/about/indore" },
    ],
  },
  {
    name: "People",
    href: "#",
    children: [
      { name: "Faculty", href: "/people/faculty" },
      { name: "Staff", href: "/people/staff" },
      {
        name: "Students",
        href: "#",
        subItems: [
          { name: "BTech Students", href: "/people/btech-students" },
          { name: "MTech Students", href: "/people/mtech-students" },
          { name: "MS (Research)", href: "/people/ms-students" },
          { name: "PhD Students", href: "/people/phd-students" },
        ],
      },
      {
        name: "Alumni",
        href: "#",
        subItems: [
          { name: "BTech Alumni", href: "/people/alumni/btech/2020-24" },
          { name: "MTech Alumni", href: "/people/alumni/mtech" },
          { name: "MS Alumni", href: "/people/alumni/ms" },
          { name: "PhD Alumni", href: "/people/alumni/phd" },
        ],
      },
    ],
  },
  {
    name: "Research",
    href: "#",
    children: [
      { name: "Research Areas", href: "/research/areas" },
      { name: "Research Overview", href: "/research" },
      {
        name: "Sponsored Projects",
        href: "#",
        subItems: [
          { name: "Research Projects", href: "/research/sponsored-projects/research" },
          { name: "GIAN Projects", href: "/research/sponsored-projects/gian" },
          { name: "Fellowships", href: "/research/sponsored-projects/fellowships" },
        ],
      },
      {
        name: "Publications",
        href: "#",
        subItems: [
          { name: "Journal Papers", href: "/research/publications/journal" },
          { name: "Conference Papers", href: "/research/publications/conference" },
          { name: "Patents", href: "/research/publications/patent" },
          { name: "Books", href: "/research/publications/books" },
          { name: "Book Chapters", href: "/research/publications/book-chapter" },
        ],
      },
    ],
  },
  {
    name: "Academics",
    href: "#",
    children: [
      { name: "BTech Program", href: "/programs/btech" },
      { name: "MTech Program", href: "/programs/mtech" },
      { name: "MS (Research)", href: "/programs/ms" },
      { name: "PhD Program", href: "/programs/phd" },
      { name: "Course Catalog", href: "/teaching/courses" },
      {
        name: "External",
        href: "#",
        subItems: [
          { name: "Moodle LMS", href: "https://lms.iiti.ac.in/" },
        ],
      },
    ],
  },
  {
    name: "Join Us",
    href: "#",
    children: [
      { name: "Prospective Faculty", href: "/join/faculty" },
      { name: "BTech Admissions", href: "/join/btech" },
      { name: "MTech Admissions", href: "/join/mtech" },
      { name: "MS Admissions", href: "/join/ms" },
      { name: "PhD Admissions", href: "/join/phd" },
      { name: "Internships", href: "/join/interns" },
    ],
  },
  {
    name: "Student Corner",
    href: "#",
    children: [
      { name: "Placement Details", href: "/StudentCorner/PlacementDetails" },
      { name: "Seminar & Outreach", href: "https://events.cse.iiti.ac.in/" },
      { name: "Student Association", href: "#" },
      { name: "Forms", href: "/StudentCorner/forms" },
    ],
  },
  { name: "Contact", href: "/contact" },
];

/* ──────────────────────────────────────────
   NAVBAR COMPONENT
────────────────────────────────────────── */
export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  /* Sticky scroll state */
  const [scrolled, setScrolled] = useState(false);

  /* Desktop dropdown */
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  /* Mobile */
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [mobileSubExpanded, setMobileSubExpanded] = useState<string | null>(null);

  /* Search overlay */
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  /* Scroll effect */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close dropdown on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
        setActiveSub(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* Focus search input when opened */
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const isExternal = (href: string) => href.startsWith("http");

  return (
    <>
      {/* ─── ANNOUNCEMENT / TOP BAR ─── */}
      <div className="bg-navy-900 dark:bg-navy-950 text-white/80 text-xs py-2 border-b border-white/5 hidden md:block">
        <div className="max-w-screen-2xl mx-auto px-6 xl:px-12 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse-slow" />
            PhD &amp; MTech Admissions 2025–26 are open.
            <Link href="/join/phd" className="text-gold-400 underline underline-offset-2 hover:text-gold-300 ml-1">
              Apply now →
            </Link>
          </span>
          <a
            href="https://www.iiti.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            IIT Indore <ExternalLink size={11} />
          </a>
        </div>
      </div>

      {/* ─── BRAND BAR ─── */}
      <div className="bg-navy-900 dark:bg-navy-950 text-white">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12 py-4 md:py-5 flex items-center justify-between gap-6">
          {/* Logo + Title */}
          <Link href="/" className="flex items-center gap-3 md:gap-5 group">
            {/* CSE Logo placeholder */}
            <div className="relative flex-shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
              {/* Replace with actual logo: <Image src="/png/cselogo.png" alt="CSE Logo" fill className="object-contain p-1" /> */}
              <span className="text-gold-500 font-display font-bold text-lg md:text-2xl tracking-tight">
                CSE
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block px-2 py-0.5 bg-gold-500/15 text-gold-400 rounded text-[10px] font-semibold tracking-widest uppercase border border-gold-500/20">
                  Department of
                </span>
              </div>
              <h1 className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight text-white group-hover:text-gold-200 transition-colors">
                Computer Science{" "}
                <span className="text-gold-400">&amp;</span> Engineering
              </h1>
              <p className="text-xs md:text-sm text-white/60 mt-0.5 font-medium tracking-wide">
                भारतीय प्रौद्योगिकी संस्थान इंदौर · Indian Institute of Technology Indore
              </p>
            </div>
          </Link>

          {/* IIT Logo */}
          <div className="hidden lg:flex flex-col items-end gap-2">
            <div className="w-20 h-20 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
              {/* Replace: <Image src="/png/iitlogo.png" alt="IIT Indore" fill className="object-contain p-2" /> */}
              <span className="text-white/50 text-xs text-center leading-tight font-semibold">
                IIT<br />INDORE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── STICKY NAV BAR ─── */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-navy-900/98 backdrop-blur-xl shadow-nav"
            : "bg-navy-900 dark:bg-navy-900"
        }`}
        ref={menuRef}
      >
        <div className="max-w-screen-2xl mx-auto px-2 sm:px-4 xl:px-12">
          {/* ── DESKTOP NAV ── */}
          <div className="hidden lg:flex items-center justify-between h-14">
            {/* Links */}
            <div className="flex items-center gap-0 xl:gap-1">
              {navTree.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => {
                    setActiveMenu(item.name);
                    setActiveSub(null);
                  }}
                  onMouseLeave={() => {
                    setActiveMenu(null);
                    setActiveSub(null);
                  }}
                >
                  {/* Top-level link */}
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      if (item.children) e.preventDefault();
                    }}
                    className={`nav-link-underline flex items-center gap-1 px-3 xl:px-4 py-5 text-sm font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap ${
                      activeMenu === item.name
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {item.name}
                    {item.children && (
                      <ChevronDown
                        size={12}
                        className={`mt-0.5 transition-transform duration-200 ${
                          activeMenu === item.name ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>

                  {/* Active underline */}
                  {activeMenu === item.name && (
                    <span className="absolute bottom-0 inset-x-3 h-0.5 bg-gradient-to-r from-gold-500 to-gold-400 rounded-t" />
                  )}

                  {/* Dropdown */}
                  {item.children && activeMenu === item.name && (
                    <div className="absolute top-full left-0 mt-0 z-50 min-w-[220px] mega-dropdown rounded-b-xl rounded-tr-xl overflow-hidden">
                      {item.children.map((child) => (
                        <div
                          key={child.name}
                          className="relative"
                          onMouseEnter={() => setActiveSub(child.name)}
                          onMouseLeave={() => setActiveSub(null)}
                        >
                          {child.subItems ? (
                            <>
                              <button className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-left transition-colors duration-150 text-[var(--dropdown-text)] hover:bg-[var(--dropdown-hover)] hover:text-gold-600 dark:hover:text-gold-400">
                                {child.name}
                                <ChevronRight size={14} className="opacity-60" />
                              </button>
                              {/* Sub-flyout */}
                              {activeSub === child.name && (
                                <div className="absolute left-full top-0 min-w-[200px] mega-dropdown rounded-r-xl rounded-bl-xl overflow-hidden">
                                  {child.subItems.map((sub) => (
                                    <Link
                                      key={sub.name}
                                      href={sub.href || "#"}
                                      target={sub.href && isExternal(sub.href) ? "_blank" : "_self"}
                                      rel={sub.href && isExternal(sub.href) ? "noopener noreferrer" : ""}
                                      onClick={() => {
                                        setActiveMenu(null);
                                        setActiveSub(null);
                                      }}
                                      className="flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors duration-150 text-[var(--dropdown-text)] hover:bg-[var(--dropdown-hover)] hover:text-gold-600 dark:hover:text-gold-400"
                                    >
                                      {sub.name}
                                      {sub.href && isExternal(sub.href) && (
                                        <ExternalLink size={11} className="opacity-50" />
                                      )}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </>
                          ) : (
                            <Link
                              href={child.href || "#"}
                              target={child.href && isExternal(child.href) ? "_blank" : "_self"}
                              rel={child.href && isExternal(child.href) ? "noopener noreferrer" : ""}
                              onClick={() => {
                                setActiveMenu(null);
                                setActiveSub(null);
                              }}
                              className="flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors duration-150 text-[var(--dropdown-text)] hover:bg-[var(--dropdown-hover)] hover:text-gold-600 dark:hover:text-gold-400"
                            >
                              {child.name}
                              {child.href && isExternal(child.href) && (
                                <ExternalLink size={11} className="opacity-50" />
                              )}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Search"
              >
                <Search size={17} />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
          </div>

          {/* ── MOBILE NAV ── */}
          <div className="lg:hidden flex items-center justify-between h-14 px-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-gold-400 font-display font-bold text-lg">CSE</span>
              <span className="text-white/60 text-sm font-medium">· IIT Indore</span>
            </Link>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── MOBILE DRAWER ── */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-navy-900/98 backdrop-blur-xl">
            <div className="max-h-[70vh] overflow-y-auto px-4 py-3 space-y-1">
              {navTree.map((item) => (
                <div key={item.name}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() =>
                          setMobileExpanded((v) => (v === item.name ? null : item.name))
                        }
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 text-sm font-semibold transition-colors"
                      >
                        {item.name}
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${
                            mobileExpanded === item.name ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileExpanded === item.name && (
                        <div className="ml-4 mt-1 border-l-2 border-gold-500/30 pl-3 space-y-0.5 pb-2">
                          {item.children.map((child) => (
                            <div key={child.name}>
                              {child.subItems ? (
                                <>
                                  <button
                                    onClick={() =>
                                      setMobileSubExpanded((v) =>
                                        v === child.name ? null : child.name
                                      )
                                    }
                                    className="w-full flex items-center justify-between px-3 py-2 text-white/70 hover:text-white text-sm transition-colors"
                                  >
                                    {child.name}
                                    <ChevronDown
                                      size={12}
                                      className={`transition-transform duration-200 ${
                                        mobileSubExpanded === child.name ? "rotate-180" : ""
                                      }`}
                                    />
                                  </button>
                                  {mobileSubExpanded === child.name && (
                                    <div className="ml-3 border-l border-white/10 pl-3 space-y-0.5">
                                      {child.subItems.map((sub) => (
                                        <Link
                                          key={sub.name}
                                          href={sub.href || "#"}
                                          onClick={() => setMobileOpen(false)}
                                          className="block px-2 py-1.5 text-white/60 hover:text-white text-xs transition-colors"
                                        >
                                          {sub.name}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </>
                              ) : (
                                <Link
                                  href={child.href || "#"}
                                  target={child.href && isExternal(child.href) ? "_blank" : "_self"}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex items-center gap-1.5 px-3 py-2 text-white/70 hover:text-white text-sm transition-colors"
                                >
                                  {child.name}
                                  {child.href && isExternal(child.href) && (
                                    <ExternalLink size={10} className="opacity-50" />
                                  )}
                                </Link>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 text-sm font-semibold transition-colors"
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* ─── SEARCH OVERLAY ─── */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[200] bg-navy-950/90 backdrop-blur-md flex items-start justify-center pt-24 px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="w-full max-w-2xl">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
              />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search faculty, research, courses, news…"
                className="w-full bg-navy-800 text-white placeholder-white/30 border border-white/10 rounded-xl pl-12 pr-12 py-4 text-base focus:outline-none focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/20 transition-all"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>
            <p className="mt-4 text-center text-white/30 text-sm">
              Press{" "}
              <kbd className="px-2 py-0.5 bg-white/10 rounded text-xs font-mono">Esc</kbd>{" "}
              to close
            </p>
            {/* Placeholder search hint */}
            {!searchQuery && (
              <div className="mt-6 grid grid-cols-3 gap-3">
                {["Faculty", "PhD Admissions", "Research Areas", "Course Catalog", "Events", "Contact"].map(
                  (hint) => (
                    <button
                      key={hint}
                      onClick={() => setSearchQuery(hint)}
                      className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 text-sm transition-colors text-left"
                    >
                      {hint}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
