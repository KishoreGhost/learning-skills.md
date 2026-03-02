import { Trophy } from "lucide-react";
import { siteData } from "@/lib/siteData";
import { SectionHeading } from "./SectionHeading";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";

export default function AchievementsSection() {
  return (
    <Container id="achievements" className="py-16 md:py-24">
      <SectionHeading
        eyebrow="Achievements"
        title="Execution under pressure, leadership in delivery"
        subtitle="A record of shipping outcomes, not just writing code."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {siteData.achievements.map((item, index) => (
          <Reveal
            key={item}
            delay={index * 0.05}
            className="flex items-start gap-3 rounded-2xl border border-line bg-panelSoft p-5"
          >
            <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <p className="text-sm text-textMuted md:text-base">{item}</p>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}