import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/config";

export default function CTASection() {
  return (
    <section
      id="contact-cta"
      className="py-16 sm:py-24 border-t border-[var(--border-default)] bg-[var(--bg-canvas)]"
    >
      <div className="section-container">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Contact
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
              Have a project or opportunity in mind?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              I&apos;m interested in connecting with teams working on
              interesting software projects and opportunities in full-stack
              development.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4 flex-shrink-0">
            <Button
              href="/contact"
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              Get in Touch
            </Button>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-[var(--accent-primary)] transition-colors duration-150"
              >
                {siteConfig.email}
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">
                ·
              </span>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
