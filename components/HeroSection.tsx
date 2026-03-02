"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { Container } from "./ui/Container";
import { Pill } from "./ui/Pill";
import { siteData } from "@/lib/siteData";

export default function HeroSection() {
  return (
    <Container id="hero" className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      <div className="absolute inset-x-0 -top-24 h-[380px] bg-halo" aria-hidden />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative"
      >
        <div className="mb-6 flex flex-wrap gap-2">
          {siteData.availability.map((item) => (
            <Pill key={item} label={item} />
          ))}
        </div>

        <h1 className="max-w-5xl text-5xl font-bold leading-[0.95] tracking-tight text-text md:text-8xl">
          {siteData.name}
        </h1>

        <p className="mt-5 max-w-4xl text-lg font-medium text-accent md:text-2xl">{siteData.headline}</p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-textMuted md:text-lg">{siteData.intro}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-bg transition hover:bg-brandStrong"
          >
            View Projects <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-6 py-3 text-sm font-semibold text-text transition hover:border-brand/70 hover:text-brand"
          >
            Hire Me
          </Link>

          <a
            href={siteData.resumeFile}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line bg-transparent px-6 py-3 text-sm font-semibold text-textMuted transition hover:border-text hover:text-text"
          >
            Download Resume <Download className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <a href={siteData.github} target="_blank" rel="noreferrer" className="text-textMuted transition hover:text-text">
            <Github className="h-5 w-5" />
          </a>
          <a href={siteData.linkedin} target="_blank" rel="noreferrer" className="text-textMuted transition hover:text-text">
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </motion.div>
    </Container>
  );
}