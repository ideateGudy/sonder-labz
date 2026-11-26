import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/features/projects/queries";
import { FadeInView } from "@/components/site/MotionWrapper";
import { ArrowLeft, ExternalLink, Code, ArrowRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-[var(--section-space)]">
      <Container>
        <FadeInView direction="left" distance={16}>
          <div className="mb-8">
            <Button asChild variant="ghost" size="sm">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
              >
                <ArrowLeft className="size-4" />
                <span>Back to all projects</span>
              </Link>
            </Button>
          </div>
        </FadeInView>

        <div className="max-w-4xl space-y-8">
          <FadeInView direction="up">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {project.platforms.map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-border bg-[color:var(--surface-subtle)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground font-display leading-[1.08]">
                {project.title}
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-[62ch]">
                {project.summary}
              </p>
            </div>
          </FadeInView>

          {(project.liveUrl || project.repoUrl) && (
            <FadeInView direction="up" delay={0.08}>
              <div className="flex flex-wrap items-center gap-4 border-y border-border/70 py-4">
                {project.liveUrl && (
                  <Button asChild variant="primary">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <span>Launch Live System</span>
                      <ExternalLink className="size-4" />
                    </a>
                  </Button>
                )}
                {project.repoUrl && (
                  <Button asChild variant="secondary">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <Code className="size-4" />
                      <span>View Repository</span>
                    </a>
                  </Button>
                )}
              </div>
            </FadeInView>
          )}

          <FadeInView direction="up" delay={0.12}>
            <GlassCard tone="architectural" padding="lg" className="space-y-8">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Our Engineering Role
                </h2>
                <p className="text-base font-medium text-foreground">{project.role}</p>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Architecture &amp; Implementation
                </h2>
                <div className="text-base text-foreground/90 leading-relaxed whitespace-pre-line max-w-[68ch]">
                  {project.description}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border bg-[color:var(--surface-subtle)] px-3 py-1.5 text-xs font-mono text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </FadeInView>

          <FadeInView direction="up" delay={0.15}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border/70 pt-8">
              <div>
                <h2 className="text-lg font-bold font-display text-foreground">
                  Building a similar system?
                </h2>
                <p className="text-sm text-muted-foreground">
                  Tell us about your architecture goals and timeline.
                </p>
              </div>
              <Button asChild variant="primary">
                <Link href="/contact" className="inline-flex items-center gap-2">
                  <span>Start a conversation</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </FadeInView>
        </div>
      </Container>
    </div>
  );
}
