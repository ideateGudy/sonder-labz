import { Container } from "@/components/site/container";
import { GlassCard } from "@/components/ui/glass-card";
import { getContent } from "@/features/content/queries";
import { FadeInView } from "@/components/site/MotionWrapper";

export const metadata = {
  title: "Terms of Service",
  description: "Sonder Labz terms of service.",
};

export default async function TermsPage() {
  const terms = await getContent("terms");

  return (
    <div className="py-[var(--section-space)]">
      <Container>
        <div className="max-w-[68ch] mx-auto space-y-6">
          <FadeInView direction="up">
            <div>
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[color:var(--accent-text)] mb-2">
                Legal
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-foreground font-display">
                {terms.title}
              </h1>
              <p className="mt-2 text-xs font-mono text-muted-foreground">
                Last updated: {terms.lastUpdated}
              </p>
            </div>
          </FadeInView>

          <FadeInView direction="up" delay={0.08}>
            <GlassCard tone="architectural" padding="lg">
              <div className="text-base text-foreground/90 leading-relaxed whitespace-pre-line">
                {terms.content}
              </div>
            </GlassCard>
          </FadeInView>
        </div>
      </Container>
    </div>
  );
}
