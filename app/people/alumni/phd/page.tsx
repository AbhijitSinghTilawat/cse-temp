import type { Metadata } from "next";
import PageHeader from "@/app/components/ui/PageHeader";
import PlaceholderImage from "@/app/components/ui/PlaceholderImage";
import Badge from "@/app/components/ui/Badge";

export const metadata: Metadata = { title: "PhD Alumni" };

const ALUMNI = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `PhD Scholar Name ${i + 1} — Replace`,
  year: 2020 - i,
  area: ["AI/ML", "Algorithms", "Security", "Vision", "NLP"][i % 5],
  current: `Current Role — Replace`,
}));

export default function PhDAlumniPage() {
  return (
    <>
      <PageHeader eyebrow="Alumni" title="PhD Alumni" subtitle="Distinguished doctoral graduates." breadcrumbs={[{ label: "People" }, { label: "Alumni" }, { label: "PhD" }]} />
      <div className="bg-[var(--bg-page)] py-16 md:py-20">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {ALUMNI.map((a) => (
              <div key={a.id} className="cse-card rounded-2xl overflow-hidden">
                <PlaceholderImage label="Alumni Photo" aspectRatio="1/1" hint="Replace: /alumni/APhd/[rollno].jpg" accent="gold" />
                <div className="p-4 space-y-2">
                  <h3 className="font-display font-bold text-sm text-navy-900 dark:text-white italic">{a.name}</h3>
                  <p className="text-[10px] text-gray-400">PhD {a.year}</p>
                  <Badge variant="gold" size="sm">{a.area}</Badge>
                  <p className="text-[11px] text-tech-500 dark:text-tech-400 italic">{a.current}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-gray-400 italic">Placeholder — replace with real data from lib/alumniData.ts</p>
        </div>
      </div>
    </>
  );
}
