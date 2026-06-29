import type { Metadata } from "next";
import PageHeader from "@/app/components/ui/PageHeader";
import PlaceholderImage from "@/app/components/ui/PlaceholderImage";

type Props = { params: { year: string } };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `B.Tech ${params.year} Students` };
}

export default function BTechStudentsYearPage({ params }: Props) {
  const STUDENTS = Array.from({ length: 20 }, (_, i) => ({ id: i + 1, name: `Student Name ${i + 1} — Replace`, rollNo: `[Roll] — Replace` }));
  return (
    <>
      <PageHeader eyebrow="Students" title={`B.Tech ${params.year} Batch`} subtitle={`Current B.Tech students in the ${params.year} batch.`} breadcrumbs={[{ label: "People" }, { label: "B.Tech Students" }, { label: params.year }]} />
      <div className="bg-[var(--bg-page)] py-16 md:py-20">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {STUDENTS.map((s) => (
              <div key={s.id} className="cse-card rounded-xl overflow-hidden text-center">
                <PlaceholderImage label="Photo" aspectRatio="1/1" hint="Replace" accent="teal" />
                <div className="p-2"><p className="text-xs font-semibold italic truncate">{s.name}</p><p className="text-[10px] text-gray-400 font-mono">{s.rollNo}</p></div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-gray-400 italic">Replace with real data from lib/studentData.ts</p>
        </div>
      </div>
    </>
  );
}
