import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/lib/siteData";
import { SectionHeading } from "./SectionHeading";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";

export default function ProjectsSection() {
  return (
    <Container id="projects" className="py-16 md:py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Selected product builds"
        subtitle="Each project maps a business problem to a technical solution and measurable outcome."
      />

      <div className="space-y-6">
        {siteData.projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 0.06}
            className="rounded-3xl border border-line bg-panel p-7 shadow-card md:p-9"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h3 className="text-2xl font-semibold text-text md:text-3xl">{project.title}</h3>
              <div className="flex gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-textMuted transition hover:text-text"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-textMuted transition hover:text-text"
                >
                  Live <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mt-6 grid gap-5 text-sm md:grid-cols-2 md:gap-7 md:text-base">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand">Problem</p>
                <p className="text-textMuted">{project.problem}</p>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand">Solution</p>
                <p className="text-textMuted">{project.solution}</p>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand">Impact</p>
                <p className="text-textMuted">{project.impact}</p>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={`${project.title}-${tech}`} className="rounded-full border border-line px-3 py-1 text-xs text-textMuted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}