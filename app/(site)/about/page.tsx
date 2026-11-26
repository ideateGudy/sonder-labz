import { Container } from "@/components/site/container";
import { GlassCard } from "@/components/ui/glass-card";
import { getContent } from "@/features/content/queries";
import { getTeamMembers } from "@/features/team/queries";
import { FadeInView, StaggerChildren } from "@/components/site/MotionWrapper";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "About & Team",
  description: "Learn about the Sonder Labz philosophy, approach, and our engineering team.",
};

export default async function AboutPage() {
  const [aboutContent, teamList] = await Promise.all([
    getContent("about"),
    getTeamMembers(),
  ]);

  return (
    <div className="py-[var(--section-space)]">
      <Container>
        <FadeInView direction="up">
          <div className="max-w-[65ch] mb-16 space-y-5">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[color:var(--accent-text)]">
              Studio
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground font-display leading-[1.08]">
              {aboutContent.heading}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed whitespace-pre-line">
              {aboutContent.story}
            </p>
          </div>
        </FadeInView>

        {/* Values — Ruled Editorial Grid */}
        {aboutContent.values && aboutContent.values.length > 0 && (
          <div className="mb-20">
            <FadeInView direction="up">
              <h2 className="text-2xl font-bold font-display text-foreground mb-8">
                Guiding Principles
              </h2>
            </FadeInView>
            <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.1}>
              {aboutContent.values.map((v, i) => (
                <div key={i} className="border-t-2 border-border pt-6 space-y-2.5">
                  <span className="text-xs font-mono font-semibold text-[color:var(--accent-text)]">
                    0{i + 1}
                  </span>
                  <h3 className="text-lg font-bold text-foreground">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {v.description}
                  </p>
                </div>
              ))}
            </StaggerChildren>
          </div>
        )}

        {/* Team Section */}
        <div>
          <FadeInView direction="up">
            <h2 className="text-2xl font-bold font-display text-foreground mb-8">
              The Team
            </h2>
          </FadeInView>
          <StaggerChildren
            className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6"
            staggerDelay={0.1}
          >
            {teamList.map((member) => (
              <GlassCard key={member.id} tone="architectural" padding="lg" className="space-y-4">
                {member.photoUrl ? (
                  <div className="size-20 rounded-full overflow-hidden border border-border shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="size-20 rounded-full border border-border bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl font-display">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>

                <div className="flex flex-wrap gap-4 pt-1">
                  {member.links?.website && (
                    <a
                      href={member.links.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-foreground underline-offset-4 [@media(hover:hover)]:hover:underline"
                    >
                      <span>Website</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  )}
                  {member.links?.github && (
                    <a
                      href={member.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-foreground underline-offset-4 [@media(hover:hover)]:hover:underline"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  )}
                </div>
              </GlassCard>
            ))}
          </StaggerChildren>
        </div>
      </Container>
    </div>
  );
}
