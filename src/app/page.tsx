import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TechStackSection from "@/components/sections/TechStackSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Harshal Ahire | Full-Stack Developer",
  description:
    "Final-year Computer Science Engineering student and Full-Stack Developer building practical web applications using Python, Django, React and Next.js.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <TechStackSection />
      <CTASection />
    </>
  );
}
