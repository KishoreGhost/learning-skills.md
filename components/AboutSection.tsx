import { SectionHeading } from "./SectionHeading";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { siteData } from "@/lib/siteData";

export default function AboutSection() {
  return (
    <Container id="about" className="py-16 md:py-24">
      <SectionHeading
        eyebrow="About"
        title="Builder mindset. Product focus. Engineering depth."
        subtitle="I optimize for outcomes, not vanity metrics."
      />

      <Reveal className="grid gap-8 rounded-3xl border border-line bg-panel/80 p-8 shadow-card md:grid-cols-[1.6fr_1fr] md:p-10">
        <p className="text-base leading-relaxed text-textMuted md:text-lg">{siteData.about}</p>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">Core Positioning</p>
          <ul className="space-y-3 text-sm text-textMuted md:text-base">
            <li>Full Stack Developer with AI execution capability</li>
            <li>Hackathon winner with delivery-first leadership</li>
            <li>Startup-ready engineer for high-velocity product teams</li>
            <li>Freelance-ready partner for MVP and growth builds</li>
          </ul>
        </div>
      </Reveal>
    </Container>
  );
}