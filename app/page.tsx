import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const SkillsSection = dynamic(() => import("@/components/SkillsSection"));
const ProjectsSection = dynamic(() => import("@/components/ProjectsSection"));
const AchievementsSection = dynamic(() => import("@/components/AchievementsSection"));
const ServicesSection = dynamic(() => import("@/components/ServicesSection"));
const ContactSection = dynamic(() => import("@/components/ContactSection"));

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}