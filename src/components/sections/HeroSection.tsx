import { ArrowDownToLine } from "lucide-react";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/config";

export default function HeroSection() {
  return (
    <section id="hero" className="bg-[var(--bg-canvas)] pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="section-container">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-4">
            Hello, I&apos;m
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
            {siteConfig.name}.
          </h1>

          <p className="text-lg sm:text-xl font-medium text-[var(--text-primary)] leading-snug mb-4">
            Full-Stack Developer building practical web applications with Python,
            Django, React and Next.js.
          </p>

          <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-8">
            Final-year Computer Science Engineering student at Pimpri Chinchwad
            University, Pune. Focused on building useful software, developing
            backend systems, and creating thoughtful web experiences.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8">
            <Button
              href="/projects"
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              View Projects
            </Button>
            <Button
              href={siteConfig.resumeUrl}
              variant="secondary"
              size="md"
              external
              className="w-full sm:w-auto"
            >
              <ArrowDownToLine className="w-4 h-4" />
              <span>Download Resume</span>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-primary)] transition-colors duration-150"
            >
              GitHub
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-primary)] transition-colors duration-150"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-[var(--accent-primary)] transition-colors duration-150"
            >
              Email
            </a>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              ·
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {siteConfig.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
