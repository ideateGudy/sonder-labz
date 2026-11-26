import { getContents } from "@/features/content/queries";
import type { SectionKey } from "@/features/content/schemas";
import { ContentEditorForm } from "@/components/admin/ContentEditorForm";

export default async function AdminContentPage() {
  const content = await getContents([
    "hero",
    "servicesIntro",
    "process",
    "about",
    "cta",
    "privacy",
    "terms",
  ]);

  const sections: Array<{ key: SectionKey; data: Record<string, unknown> }> = [
    { key: "hero", data: content.hero },
    { key: "servicesIntro", data: content.servicesIntro },
    { key: "process", data: content.process },
    { key: "about", data: content.about },
    { key: "cta", data: content.cta },
    { key: "privacy", data: content.privacy },
    { key: "terms", data: content.terms },
  ];

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-display">
          Website Content Editor
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Update text, headings, steps, and copy across every public page in real time.
        </p>
      </div>

      <div className="space-y-10">
        {sections.map((s) => (
          <div
            key={s.key}
            className="p-6 md:p-8 rounded-[var(--radius-lg)] border border-border bg-card shadow-sm"
          >
            <ContentEditorForm sectionKey={s.key} initialData={s.data} />
          </div>
        ))}
      </div>
    </div>
  );
}
