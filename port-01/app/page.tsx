import { HeroBanner } from "@/components/HeroBanner";
import { IntroOverlay } from "@/components/IntroOverlay";
import { MascotWidget } from "@/components/MascotWidget";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { StackSection } from "@/components/StackSection";
import { VinylPlayer } from "@/components/VinylPlayer";
import {
  EXPERIENCE,
  METRICS,
  PIPELINE_STEPS,
  PROFILE,
  PROJECTS,
} from "@/lib/data";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-bg text-fg">
      <IntroOverlay />
      <Navbar />
      <MascotWidget />

      <main className="mx-auto max-w-[46rem] px-4 pb-20 pt-6 sm:pt-8">
        {/* Exact adityawagh.online Hero: 16/5.9 amber banner + overlapping circular avatar + thought bubble + signature */}
        <HeroBanner />

        {/* Key Impact Metrics */}
        <Reveal delay={80} className="mt-6">
          <div className="frame rounded-[16px] bg-surface p-4 sm:p-5">
            <span className="x tl" />
            <span className="x tr" />
            <span className="x bl" />
            <span className="x br" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {METRICS.map((metric) => (
                <div key={metric.label} className="space-y-0.5">
                  <p className="pixel text-2xl text-fg sm:text-[1.75rem]">
                    {metric.value}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    {metric.label}
                  </p>
                  <p className="text-[11px] leading-snug text-muted/80">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Spinning Vinyl Player (dashed crosshair frame matching screenshot) */}
        <Reveal delay={100}>
          <VinylPlayer />
        </Reveal>

        {/* GitHub-style Contribution Grid Preview (dashed crosshair frame) */}
        <Reveal delay={120} className="mt-5">
          <div className="frame rounded-[16px] bg-surface p-4 sm:p-5">
            <span className="x tl" />
            <span className="x tr" />
            <span className="x bl" />
            <span className="x br" />
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted">
              <span className="font-medium text-fg">
                1,840{" "}
                <span className="font-normal text-muted">
                  contributions in 2026
                </span>
              </span>
              <span className="text-ok">Active · 2026</span>
            </div>
            <div className="grid grid-cols-[repeat(28,minmax(0,1fr))] gap-1">
              {Array.from({ length: 140 }, (_, n) => `d${n}`).map((id, idx) => {
                const level = (idx * 7 + (idx % 5) * 3) % 5;
                const cls =
                  level === 0
                    ? "bg-fg/[0.06]"
                    : level === 1
                      ? "bg-[#0e4429]"
                      : level === 2
                        ? "bg-[#006d32]"
                        : level === 3
                          ? "bg-[#26a641]"
                          : "bg-[#39d353]";
                return (
                  <span
                    key={id}
                    aria-hidden="true"
                    className={`aspect-square rounded-[2px] ${cls}`}
                  />
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* About */}
        <section id="about" className="mt-14 scroll-mt-20">
          <Reveal>
            <div className="frame rounded-[16px] bg-surface p-5 sm:p-6">
              <span className="x tl" />
              <span className="x tr" />
              <span className="x bl" />
              <span className="x br" />
              <h2 className="label">About</h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-fg/90">
                {PROFILE.bio}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-2 border-t border-line pt-4 text-[13px] sm:grid-cols-2">
                {PIPELINE_STEPS.map((step) => (
                  <div
                    key={step.id}
                    className="flex items-center justify-between gap-2 py-1"
                  >
                    <span className="text-fg/85">{step.label}</span>
                    <span className="font-mono text-[10.5px] text-muted">
                      {step.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Experience Timeline (clean vertical hairline matching screenshot) */}
        <section id="experience" className="mt-14 scroll-mt-20">
          <Reveal>
            <div className="frame rounded-[16px] bg-surface p-5 sm:p-6">
              <span className="x tl" />
              <span className="x tr" />
              <span className="x bl" />
              <span className="x br" />
              <h2 className="label">Experience</h2>
              <div className="relative mt-5 space-y-6 border-l border-line pl-5">
                {EXPERIENCE.map((item) => (
                  <article key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[24px] top-1.5 h-2 w-2 rounded-full border border-bg bg-accent"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[15px] font-medium text-fg">
                        {item.role} ·{" "}
                        <span className="font-normal text-muted">
                          {item.company}
                        </span>
                      </h3>
                      <span className="font-mono text-[11px] text-muted">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-muted">
                      {item.location} · {item.type}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-fg/85">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-muted" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Projects (horizontal row list matching screenshot) */}
        <section id="projects" className="mt-14 scroll-mt-20">
          <Reveal>
            <div className="frame rounded-[16px] bg-surface p-5 sm:p-6">
              <span className="x tl" />
              <span className="x tr" />
              <span className="x bl" />
              <span className="x br" />
              <div className="flex items-center justify-between">
                <h2 className="label">Projects</h2>
                <span className="font-mono text-[11px] text-muted">
                  {PROJECTS.length} live
                </span>
              </div>

              <div className="mt-4 divide-y divide-line border-y border-line">
                {PROJECTS.map((project) => (
                  <a
                    key={project.id}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-2 flex items-center justify-between gap-4 rounded-xl px-2 py-4 transition-colors hover:bg-raised/40"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="hidden h-12 w-20 shrink-0 place-items-center rounded-lg border border-line bg-bg font-mono text-[10px] uppercase tracking-wider text-accent sm:grid">
                        {project.title.slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-[15px] font-medium text-fg transition-colors group-hover:text-accent">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 truncate text-[13px] text-muted">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-muted">
                      <span className="hidden sm:inline">{project.domain}</span>
                      <span className="transition-colors group-hover:text-accent">
                        ↗
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Stack */}
        <section id="stack" className="mt-14 scroll-mt-20">
          <Reveal>
            <StackSection />
          </Reveal>
        </section>

        {/* Contact Card */}
        <section id="contact" className="mt-14 scroll-mt-20">
          <Reveal>
            <div className="frame rounded-[16px] bg-surface p-6 sm:p-8">
              <span className="x tl" />
              <span className="x tr" />
              <span className="x bl" />
              <span className="x br" />
              <h2 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                Let&apos;s build something reliable.
              </h2>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-muted">
                Whether you&apos;re hiring for an AI or full-stack engineering
                team, integrating MCP tool workflows, or scaling multi-tenant
                cloud systems—let&apos;s connect.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  X ↗
                </a>
              </div>
            </div>
          </Reveal>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[12px] text-muted">
            <span className="flex items-center gap-2">
              <span className="sign text-base text-fg">{PROFILE.initials}</span>
              <span>© 2026 {PROFILE.name}</span>
            </span>
            <a href="#top" className="link font-mono text-[11px] uppercase">
              Back to top ↑
            </a>
          </footer>
        </section>
      </main>
    </div>
  );
}
