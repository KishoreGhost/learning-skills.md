import { siteData } from "@/lib/siteData";
import { SectionHeading } from "./SectionHeading";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";

export default function SkillsSection() {
  return (
    <Container id="skills" className="py-16 md:py-24">
      <SectionHeading
        eyebrow="Skills"
        title="Technology stack across product lifecycle"
        subtitle="Structured for performance, maintainability, and scale."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {siteData.skills.map((group, index) => (
          <Reveal
            key={group.title}
            delay={index * 0.05}
            className="rounded-2xl border border-line bg-panelSoft p-5 transition hover:border-brand/40"
          >
            <h3 className="mb-4 text-lg font-semibold text-text">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={`${group.title}-${item}`}
                  className="rounded-full border border-line px-3 py-1 text-xs font-medium text-textMuted"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}