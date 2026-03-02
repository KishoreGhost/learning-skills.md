import { Github, Linkedin, Mail } from "lucide-react";
import { Container } from "./ui/Container";
import { siteData } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="text-sm text-textMuted">(c) {new Date().getFullYear()} {siteData.name}. Built for high-impact outcomes.</p>

        <div className="flex items-center gap-4">
          <a href={siteData.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github className="h-5 w-5 text-textMuted transition hover:text-text" />
          </a>
          <a href={siteData.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5 text-textMuted transition hover:text-text" />
          </a>
          <a href={`mailto:${siteData.email}`} aria-label="Email">
            <Mail className="h-5 w-5 text-textMuted transition hover:text-text" />
          </a>
        </div>
      </Container>
    </footer>
  );
}