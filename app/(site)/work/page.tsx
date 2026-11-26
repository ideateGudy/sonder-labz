import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/site/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { getProjects } from "@/features/projects/queries";
import { FadeInView, StaggerChildren } from "@/components/site/MotionWrapper";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Work & Projects",
  description: "Browse software systems and applications engineered by Sonder Labz.",
};

async function WorkProjectsList({
  searchParams,
}: {
  searchParams: Promise<{ platform?: string }>;
}) {
  const { platform } = await searchParams;
  const currentPlatform = platform || "all";
  const projectsList = await getProjects({ platform: currentPlatform });

  const platforms = [
    { id: "all", label: "All Platforms" },
    { id: "web", label: "Web" },
    { id: "mobile", label: "Mobile" },
    { id: "desktop", label: "Desktop" },
  ];

  return (
    <>
      {/* Platform Filter Bar */}
      <FadeInView direction="none" delay={0.05}>
        <nav
          aria-label="Filter projects by platform"
          className="flex flex-wrap items-center gap-2 mb-10 pb-5 border-b border-border/60"
        >
          {platforms.map((p) => {
            const isActive = currentPlatform === p.id;
            const href = p.id === "all" ? "/work" : `/work?platform=${p.id}`;

            return (
              <Link
                key={p.id}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`min-h-11 inline-flex items-center rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)] ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-[var(--shadow-sm)]"
                    : "border border-border bg-[color:var(--surface-subtle)] text-muted-foreground [@media(hover:hover)]:hover:text-foreground [@media(hover:hover)]:hover:bg-[color:var(--surface-hover)]"
                }`}
              >
                {p.label}
              </Link>
            );
          })}
        </nav>
      </FadeInView>

      {/* Project List */}
      {projectsList.length === 0 ? (
        <FadeInView>
          <GlassCard tone="architectural" padding="lg" className="text-center py-16 space-y-4">
            <p className="text-base text-muted-foreground">
              No projects found matching the selected platform.
            </p>
            <Button asChild variant="secondary">
              <Link href="/work">View all platforms</Link>
            </Button>
          </GlassCard>
        </FadeInView>
      ) : (
        <StaggerChildren
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-6"
          staggerDelay={0.08}
        >
          {projectsList.map((project) => (
            <GlassCard
              key={project.id}
              tone="architectural"
              padding="lg"
              interactive
              className="group relative flex flex-col justify-between [@media(hover:hover)]:hover:border-primary/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.platforms.map((plat) => (
                      <span
                        key={plat}
                        className="rounded-full border border-border bg-[color:var(--surface-subtle)] px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground"
                      >
                        {plat}
                      </span>
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="size-9 shrink-0 rounded-full border border-border bg-[color:var(--surface-subtle)] flex items-center justify-center text-foreground transition-colors [@media(hover:hover)]:group-hover:text-primary [@media(hover:hover)]:group-hover:border-primary/50"
                  >
                    <ArrowUpRight className="size-4" />
                  </div>
                </div>

                <h2 className="text-2xl font-bold font-display text-foreground transition-colors [@media(hover:hover)]:group-hover:text-primary mb-2">
                  <Link
                    href={`/work/${project.slug}`}
                    className="after:absolute after:inset-0 focus-visible:outline-none"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60">
                <div className="text-xs font-mono text-muted-foreground mb-2">
                  Role: {project.role}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border/60 bg-[color:var(--surface-subtle)] px-2 py-0.5 text-xs font-mono text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </StaggerChildren>
      )}
    </>
  );
}

function WorkProjectsSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading projects">
      <div className="flex gap-2 pb-5 border-b border-border/60">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-11 w-24 rounded-[var(--radius-sm)] bg-muted animate-pulse" />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="h-64 rounded-[var(--radius-lg)] border border-border bg-[color:var(--surface-subtle)] animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

export default function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ platform?: string }>;
}) {
  return (
    <div className="py-[var(--section-space)]">
      <Container>
        <FadeInView direction="up">
          <div className="max-w-[65ch] mb-12 space-y-4">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[color:var(--accent-text)]">
              Portfolio
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground font-display leading-[1.08]">
              Selected Work
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Case studies and production systems built across web, mobile, and desktop.
            </p>
          </div>
        </FadeInView>

        <Suspense fallback={<WorkProjectsSkeleton />}>
          <WorkProjectsList searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}
