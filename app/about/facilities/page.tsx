import type { Metadata } from "next";
import PageHeader from "@/app/components/ui/PageHeader";

export const metadata: Metadata = { title: "Facilities & Labs" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Facilities &amp; Labs"
        subtitle="State-of-the-art computing infrastructure and specialized research laboratories."
      />
      <div className="bg-[var(--bg-page)] py-16 md:py-24">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-12">
          <div className="rounded-2xl border border-gold-500/20 bg-gold-500/5 p-8 md:p-12 text-center space-y-4">
            <p className="text-3xl">🚧</p>
            <h2 className="font-display font-bold text-xl text-navy-900 dark:text-white">
              Facilities & Labs — Template Page
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
              This is a placeholder for the <strong>Facilities & Labs</strong> page.
              Replace this block with the real layout and import your existing
              data from <code className="font-mono text-xs bg-gold-500/10 px-1 py-0.5 rounded">lib/</code>.
            </p>
            <p className="text-xs text-gray-400 italic">
              Refer to the existing page implementation at the same route in the original repository.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
