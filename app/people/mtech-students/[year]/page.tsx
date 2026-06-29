import type { Metadata } from "next";
import PageHeader from "@/app/components/ui/PageHeader";

type Props = { params: { year: string } };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `M.Tech ${params.year} Students` };
}

export default function MTechStudentsYearPage({ params }: Props) {
  return (
    <>
      <PageHeader eyebrow="Students" title={`M.Tech ${params.year} Batch`} subtitle="Current M.Tech students." breadcrumbs={[{ label: "People" }, { label: "M.Tech Students" }, { label: params.year }]} />
      <div className="bg-[var(--bg-page)] py-16 md:py-20">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
          <div className="rounded-2xl border border-gold-500/20 bg-gold-500/5 p-8 text-center">
            <p className="text-gray-500 italic text-sm">Replace with M.Tech student data from lib/mtechStudentData.ts for batch {params.year}</p>
          </div>
        </div>
      </div>
    </>
  );
}
