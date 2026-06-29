/**
 * types/index.ts
 * Central TypeScript type definitions for the CSE Department website.
 */

/* ──────────────────────────────────────
   FACULTY
──────────────────────────────────────── */
export interface FacultyMember {
  id: string | number;
  name: string;
  designation:
    | "Professor"
    | "Associate Professor"
    | "Assistant Professor"
    | "Adjunct Professor"
    | "Visiting Faculty";
  education: string;         // e.g. "Ph.D., IIT Bombay"
  specialization: string;    // Research focus as readable string
  researchAreas: string[];   // Tags for filtering
  email: string;
  phone?: string;
  profileUrl?: string;       // Personal/institute profile URL
  profileImagePath?: string; // Path to /facultypng/[name].jpg
  googleScholarUrl?: string;
  isHoD?: boolean;
}

/* ──────────────────────────────────────
   STUDENTS
──────────────────────────────────────── */
export interface PhDStudent {
  id: string | number;
  rollNo: string;
  name: string;
  supervisor: string;
  coSupervisor?: string;
  researchArea: string;
  thesisTitle?: string;
  year: number;              // Year of joining
  status: "Ongoing" | "Submitted" | "Awarded";
  photoPath?: string;        // Path to student photo
}

export interface BTechStudent {
  id: string | number;
  rollNo: string;
  name: string;
  batch: string;             // e.g. "2021-25"
  photoPath?: string;
}

export interface MTechStudent {
  id: string | number;
  rollNo: string;
  name: string;
  batch: string;
  supervisor?: string;
  photoPath?: string;
}

export interface MSStudent {
  id: string | number;
  rollNo: string;
  name: string;
  supervisor: string;
  researchArea?: string;
  photoPath?: string;
}

/* ──────────────────────────────────────
   STAFF
──────────────────────────────────────── */
export interface StaffMember {
  id: string | number;
  name: string;
  designation: string;
  department?: string;
  email?: string;
  phone?: string;
  photoPath?: string;
}

/* ──────────────────────────────────────
   ALUMNI
──────────────────────────────────────── */
export interface AlumniMember {
  id: string | number;
  name: string;
  rollNo?: string;
  batch: string;             // e.g. "BTech 2018-22"
  program: "BTech" | "MTech" | "MS" | "PhD";
  currentRole?: string;
  company?: string;
  linkedinUrl?: string;
  photoPath?: string;
}

/* ──────────────────────────────────────
   RESEARCH
──────────────────────────────────────── */
export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  tags: string[];
  faculty: string[];         // Faculty member IDs
}

export interface ResearchProject {
  id: string | number;
  title: string;
  pi: string;                // Principal Investigator name
  coPIs?: string[];
  fundingAgency: string;
  amount?: string;
  duration: string;          // e.g. "2022–2025"
  description: string;
  areas: string[];
  status: "Active" | "Completed" | "Upcoming";
}

export interface Publication {
  id: string | number;
  type: "Journal" | "Conference" | "Patent" | "Book" | "Book Chapter";
  title: string;
  authors: string[];
  venue: string;             // Journal name or conference name
  year: number;
  doi?: string;
  url?: string;
  abstract?: string;
}

/* ──────────────────────────────────────
   NEWS & EVENTS
──────────────────────────────────────── */
export interface NewsItem {
  id: string | number;
  tag: string;               // e.g. "Award", "Publication", "Admissions"
  headline: string;
  summary?: string;
  date: string;
  href?: string;
  image?: string;
}

export interface EventItem {
  id: string | number;
  title: string;
  type: "Workshop" | "Colloquium" | "Symposium" | "Course" | "Conference" | "Webinar" | "Other";
  date: string;
  time?: string;
  location?: string;
  description?: string;
  registrationUrl?: string;
  href?: string;
}

/* ──────────────────────────────────────
   PROGRAMS
──────────────────────────────────────── */
export interface Program {
  id: "btech" | "mtech" | "ms" | "phd";
  fullName: string;
  shortName: string;
  duration: string;
  seats?: number;
  admission: string;
  description: string;
  href: string;
}

/* ──────────────────────────────────────
   NAV
──────────────────────────────────────── */
export interface NavSubItem {
  name: string;
  href?: string;
  subItems?: NavSubItem[];
}

export interface NavItem {
  name: string;
  href: string;
  children?: NavSubItem[];
}

/* ──────────────────────────────────────
   UI HELPERS
──────────────────────────────────────── */
export type ColorAccent = "gold" | "teal" | "muted";
export type Align = "left" | "center" | "right";
export type BadgeVariant = "gold" | "teal" | "navy" | "muted" | "outline";
