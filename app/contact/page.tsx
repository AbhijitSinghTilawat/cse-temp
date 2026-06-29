"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import PageHeader from "@/app/components/ui/PageHeader";
import SectionHeader from "@/app/components/ui/SectionHeader";

/* ── Key contacts ── */
const KEY_CONTACTS = [
  {
    role: "Head of Department",
    name: "Dr. [HoD Name] — Replace",
    email: "hodcse@iiti.ac.in",
    phone: "+91-731-660-XXXX",
  },
  {
    role: "Department Office",
    name: "Office Coordinator — Replace with Staff Name",
    email: "cseoffice@iiti.ac.in",
    phone: "+91-731-660-XXXX",
  },
  {
    role: "Admissions",
    name: "Admissions Coordinator — Replace",
    email: "admissions@iiti.ac.in",
    phone: "+91-731-660-XXXX",
  },
  {
    role: "Industry Relations",
    name: "Industry Liaison — Replace",
    email: "industry.cse@iiti.ac.in",
    phone: "+91-731-660-XXXX",
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    /* TODO: Integrate actual form submission endpoint.
       Options: EmailJS, Formspree, Next.js API route, or your own backend.
       Replace this placeholder handler with real submission logic. */
    console.log("Form submission (placeholder):", formState);
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="We welcome inquiries from prospective students, researchers, industry partners, and alumni."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <div className="bg-[var(--bg-page)] py-16 md:py-24">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">

            {/* ── LEFT: Info + Map ── */}
            <div className="space-y-10">

              {/* Address card */}
              <div className="cse-card rounded-2xl p-8 space-y-6">
                <SectionHeader eyebrow="Address" title="Find Us" align="left" />

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/25 flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-navy-900 dark:text-white mb-1">Postal Address</p>
                      <address className="not-italic text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        Department of Computer Science &amp; Engineering<br />
                        Indian Institute of Technology Indore<br />
                        Khandwa Road, Simrol<br />
                        Indore, Madhya Pradesh 453552<br />
                        India
                      </address>
                      <p className="text-xs text-gray-400 italic mt-1">← Replace with current official address</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-tech-500/10 border border-tech-500/25 flex items-center justify-center flex-shrink-0">
                      <Phone size={18} className="text-tech-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-navy-900 dark:text-white mb-1">Phone</p>
                      <a href="tel:+917316603503" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
                        +91 731 660 XXXX (Replace)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/25 flex items-center justify-center flex-shrink-0">
                      <Mail size={18} className="text-gold-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-navy-900 dark:text-white mb-1">Email</p>
                      <a href="mailto:cseoffice@iiti.ac.in" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gold-600 dark:hover:text-gold-400 transition-colors">
                        cseoffice@iiti.ac.in (Replace with real email)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-tech-500/10 border border-tech-500/25 flex items-center justify-center flex-shrink-0">
                      <Clock size={18} className="text-tech-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-navy-900 dark:text-white mb-1">Office Hours</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Monday – Friday: 9:00 AM – 5:30 PM IST<br />
                        <span className="italic text-gray-400 text-xs">← Replace with actual hours</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps placeholder */}
              <div className="rounded-2xl overflow-hidden border border-[var(--border-default)] aspect-video relative">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 flex flex-col items-center justify-center gap-4 text-center p-6">
                  <div
                    className="w-full h-full absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />
                  <MapPin size={36} className="text-gold-400 relative z-10" />
                  <div className="relative z-10">
                    <p className="font-display font-bold text-white text-lg mb-2">Google Maps</p>
                    <p className="text-white/40 text-sm mb-4 italic">
                      Replace this block with a real Google Maps embed<br />
                      or use next/dynamic with a map component
                    </p>
                    <a
                      href="https://maps.google.com/?q=IIT+Indore"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-500 text-navy-900 font-semibold text-sm rounded-xl hover:bg-gold-400 transition-colors"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>

              {/* Key contacts */}
              <div>
                <h3 className="font-display font-bold text-lg text-navy-900 dark:text-white mb-5">
                  Key Contacts
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {KEY_CONTACTS.map(({ role, name, email, phone }) => (
                    <div key={role} className="cse-card rounded-xl p-4 space-y-2">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gold-600 dark:text-gold-400">
                        {role}
                      </p>
                      <p className="text-sm font-semibold text-navy-900 dark:text-white italic">{name}</p>
                      <a href={`mailto:${email}`} className="text-xs text-gray-500 hover:text-gold-600 dark:hover:text-gold-400 transition-colors block">
                        {email}
                      </a>
                      <p className="text-xs text-gray-400">{phone}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── RIGHT: Contact Form ── */}
            <div>
              <div className="cse-card rounded-2xl p-8 md:p-10 sticky top-24">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center gap-6 py-12">
                    <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/25 flex items-center justify-center">
                      <CheckCircle size={32} className="text-green-500" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-navy-900 dark:text-white mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        This is a placeholder confirmation. Connect a real backend (Next.js API route, EmailJS, Formspree, etc.) for actual message delivery.
                      </p>
                    </div>
                    <button
                      onClick={() => { setSubmitted(false); setFormState({ name: "", email: "", subject: "", message: "" }); }}
                      className="text-sm text-gold-600 dark:text-gold-400 hover:text-gold-500 font-semibold transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <SectionHeader eyebrow="Contact Form" title="Send Us a Message" align="left" />
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 italic">
                        Note: Connect this form to a real backend — Formspree, EmailJS, or a custom Next.js API route.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                            placeholder="Your Name"
                            className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] placeholder-gray-400 focus:outline-none focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formState.email}
                            onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                            placeholder="your@email.com"
                            className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] placeholder-gray-400 focus:outline-none focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
                          Subject *
                        </label>
                        <select
                          required
                          value={formState.subject}
                          onChange={(e) => setFormState((s) => ({ ...s, subject: e.target.value }))}
                          className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] focus:outline-none focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15 transition-all"
                        >
                          <option value="">Select a subject…</option>
                          <option value="admissions">Admissions Inquiry</option>
                          <option value="research">Research Collaboration</option>
                          <option value="industry">Industry Partnership</option>
                          <option value="faculty">Faculty Recruitment</option>
                          <option value="alumni">Alumni</option>
                          <option value="general">General Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
                          Message *
                        </label>
                        <textarea
                          required
                          rows={6}
                          value={formState.message}
                          onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                          placeholder="Your message here…"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)] placeholder-gray-400 focus:outline-none focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15 transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold text-sm rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-glow-gold"
                      >
                        Send Message
                        <Send size={15} />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
