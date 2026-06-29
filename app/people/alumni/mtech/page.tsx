import type { Metadata } from "next";
import PageHeader from "@/app/components/ui/PageHeader";

export const metadata: Metadata = { title: "M.Tech Alumni" };

export default function MTechAlumniPage() {
  return (
    <>
      <PageHeader eyebrow="Alumni" title="M.Tech Alumni" subtitle="M.Tech graduates." breadcrumbs={[{ label: "People" }, { label: "Alumni" }, { label: "MTech" }]} />
      <div className="bg-[var(--bg-page)] py-16 md:py-20">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
          <div className="rounded-2xl border border-gold-500/20 bg-gold-500/5 p-8 text-center">
            <p className="text-gray-500 italic text-sm">Replace with M.Tech alumni data from lib/alumniData.ts</p>
          </div>
        </div>
      </div>
    </>
  );
}
