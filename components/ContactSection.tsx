import { Mail, ArrowRight } from "lucide-react";
import { siteData } from "@/lib/siteData";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";

export default function ContactSection() {
  return (
    <Container id="contact" className="py-16 md:py-24">
      <Reveal className="rounded-3xl border border-line bg-panel p-8 shadow-glow md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Contact</p>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-text md:text-5xl">
          Let&apos;s build something impactful.
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-textMuted md:text-base">
          I&apos;m available for freelance projects, startup collaborations, and full-time opportunities where execution speed and product quality both matter.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`mailto:${siteData.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-bg transition hover:bg-brandStrong"
          >
            <Mail className="h-4 w-4" />
            {siteData.email}
          </a>

          <a
            href={siteData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-text transition hover:border-brand/70"
          >
            LinkedIn <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={siteData.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-text transition hover:border-brand/70"
          >
            GitHub <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </Container>
  );
}