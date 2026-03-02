import { Code2, Bot, Rocket, Workflow } from "lucide-react";
import { siteData } from "@/lib/siteData";
import { SectionHeading } from "./SectionHeading";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";

const icons = [Code2, Bot, Rocket, Workflow];

export default function ServicesSection() {
  return (
    <Container id="services" className="py-16 md:py-24">
      <SectionHeading
        eyebrow="Services"
        title="Freelance engagements focused on measurable business output"
        subtitle="From product architecture to launch-ready delivery."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {siteData.services.map((service, index) => {
          const Icon = icons[index % icons.length];

          return (
            <Reveal
              key={service.title}
              delay={index * 0.05}
              className="rounded-2xl border border-line bg-panel p-6 transition hover:border-brand/40"
            >
              <Icon className="mb-4 h-5 w-5 text-brand" />
              <h3 className="text-xl font-semibold text-text">{service.title}</h3>
              <p className="mt-3 text-sm text-textMuted md:text-base">{service.description}</p>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.12em] text-accent">{service.deliverables}</p>
            </Reveal>
          );
        })}
      </div>
    </Container>
  );
}