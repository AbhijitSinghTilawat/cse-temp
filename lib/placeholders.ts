/**
 * lib/placeholders.ts
 *
 * Centralized placeholder data for the CSE Department website template.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * HOW TO REPLACE:
 * 1. Replace each array item with real data from your existing data files.
 * 2. For faculty/students, import from lib/facultyData.ts, lib/phdStudentData.ts etc.
 * 3. For news/events, either maintain this file manually or connect to a CMS.
 * 4. Every string containing "— Replace", "[Placeholder]", or "XXXX" needs updating.
 * ─────────────────────────────────────────────────────────────────────────
 */

/* ──────────────────────────────────────
   MARQUEE TICKER ANNOUNCEMENTS
   Used in: Homepage top ticker
──────────────────────────────────────── */
export const marqueeAnnouncements = [
  {
    id: 1,
    text: "PhD & MTech Admissions 2025–26 are now OPEN — Apply Now!",
    isImportant: true,
    href: "/join/phd",
  },
  {
    id: 2,
    text: "Welcome to the Department of Computer Science & Engineering, IIT Indore.",
    isImportant: false,
    href: null,
  },
  {
    id: 3,
    text: "[Event Name] Symposium Registration Open — Replace with actual event.",
    isImportant: true,
    href: "#",
  },
  {
    id: 4,
    text: "Faculty Positions Open — Inviting applications for [Designation]. Replace with real advertisement.",
    isImportant: false,
    href: "/join/faculty",
  },
];

/* ──────────────────────────────────────
   NEWS ITEMS
   Used in: Homepage news panel
──────────────────────────────────────── */
export const newsItems = [
  {
    id: 1,
    tag: "Award",
    headline: "Professor [Name] receives [Award Name] — Replace with actual news",
    summary: "Replace with a 1–2 sentence summary of the achievement.",
    date: "June 2025",
    href: "#",
  },
  {
    id: 2,
    tag: "Publication",
    headline: "Research paper on [Topic] published in [Journal] — Replace",
    summary: "Replace with abstract snippet or key finding from the actual paper.",
    date: "May 2025",
    href: "#",
  },
  {
    id: 3,
    tag: "Admissions",
    headline: "PhD Admissions 2025–26 Applications Invited",
    summary: "Applications are invited for the PhD program. Check eligibility and deadlines.",
    date: "April 2025",
    href: "/join/phd",
  },
  {
    id: 4,
    tag: "Achievement",
    headline: "Student [Name] wins [Competition] — Replace with actual news",
    summary: "Replace with a brief description of what the student achieved and where.",
    date: "March 2025",
    href: "#",
  },
  {
    id: 5,
    tag: "Grant",
    headline: "Faculty secures ₹[XX] Lakh grant from [Agency] — Replace",
    summary: "Replace with the actual grant details, faculty name, and research area.",
    date: "February 2025",
    href: "#",
  },
];

/* ──────────────────────────────────────
   EVENTS
   Used in: Homepage events panel
──────────────────────────────────────── */
export const eventItems = [
  {
    id: 1,
    title: "Workshop on [Topic] — Replace with actual event title",
    date: "July 15, 2025",
    time: "10:00 AM – 5:00 PM IST",
    type: "Workshop",
    location: "CSE Seminar Hall, IIT Indore",
    href: "#",
  },
  {
    id: 2,
    title: "Department Colloquium: [Speaker] on [Topic] — Replace",
    date: "July 22, 2025",
    time: "3:30 PM IST",
    type: "Colloquium",
    location: "Lecture Hall 1",
    href: "#",
  },
  {
    id: 3,
    title: "CSE Symposium [Edition] — Replace with actual symposium name",
    date: "August 5–6, 2025",
    time: "9:00 AM – 6:00 PM IST",
    type: "Symposium",
    location: "IIT Indore Campus",
    href: "#",
  },
  {
    id: 4,
    title: "Short-Term Course: [Title] — Replace with actual STC details",
    date: "August 18–22, 2025",
    time: "Full Day",
    type: "Course",
    location: "CSE Department, IIT Indore",
    href: "#",
  },
  {
    id: 5,
    title: "International Conference on [Field] (IC[ABBRV] 2025) — Replace",
    date: "September 12–14, 2025",
    time: "All Day",
    type: "Conference",
    location: "IIT Indore + Virtual",
    href: "#",
  },
];

/* ──────────────────────────────────────
   RECRUITMENT / JOB NOTIFICATIONS
   Used in: Homepage recruitment panel
──────────────────────────────────────── */
export const recruitmentItems = [
  {
    id: 1,
    text: "Faculty Positions Open — Professor / Associate Professor / Assistant Professor. Replace with actual advertisement details.",
    href: "/join/faculty",
  },
  {
    id: 2,
    text: "Project Staff Position: [Post Name] for DST Project — Replace with real notification.",
    href: "#",
  },
  {
    id: 3,
    text: "Research Associate Position at [Lab Name] — Replace with actual opening.",
    href: "#",
  },
];

/* ──────────────────────────────────────
   FEATURED ALUMNI
   Used in: Alumni section (if added)
──────────────────────────────────────── */
export const featuredAlumni = [
  {
    id: 1,
    name: "Alumni Name — Replace",
    batch: "B.Tech [Year]",
    currentRole: "Current Position — Replace with actual role",
    company: "Company / Organization — Replace",
    quote: "Placeholder quote from alumni about their IIT Indore experience. Replace with a real testimonial.",
    photoPath: null, // Replace: "/alumni/[rollno].jpg"
  },
  {
    id: 2,
    name: "Alumni Name — Replace",
    batch: "PhD [Year]",
    currentRole: "Current Position — Replace",
    company: "Company / University — Replace",
    quote: "Placeholder testimonial. Replace with actual words from this alumnus.",
    photoPath: null,
  },
  {
    id: 3,
    name: "Alumni Name — Replace",
    batch: "MTech [Year]",
    currentRole: "Current Position — Replace",
    company: "Organization — Replace",
    quote: "Placeholder quote. Replace with real testimonial content.",
    photoPath: null,
  },
];

/* ──────────────────────────────────────
   DEPARTMENT STATISTICS
   Used in: Stats bar
──────────────────────────────────────── */
export const departmentStats = {
  faculty: 35,          // Replace with actual count
  publications: 500,    // Replace with actual count
  researchLabs: 20,     // Replace with actual count
  sponsoredProjects: 25, // Replace with actual count
  phdScholars: 80,      // Replace with actual count
  btechStudents: 200,   // Replace with actual count (per batch × batches)
  alumni: 1500,         // Replace with actual count
  fundingCrores: 10,    // Replace with actual amount in Crores
};

/* ──────────────────────────────────────
   INDUSTRY PARTNERS (Logos)
   Used in: Homepage / Collaborations section
──────────────────────────────────────── */
export const industryPartners = [
  { name: "Partner Company 1 — Replace", logoPath: null },
  { name: "Partner Company 2 — Replace", logoPath: null },
  { name: "Partner Company 3 — Replace", logoPath: null },
  { name: "Partner Company 4 — Replace", logoPath: null },
  { name: "Partner Company 5 — Replace", logoPath: null },
  { name: "Partner Company 6 — Replace", logoPath: null },
];
