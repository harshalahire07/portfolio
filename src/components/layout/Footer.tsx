import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-default)] bg-[var(--bg-canvas)]">
      <div className="section-container py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8">
          <div>
            <p className="font-semibold text-base text-[var(--text-primary)] tracking-tight">
              {siteConfig.name}
            </p>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Full-Stack Developer
            </p>
          </div>

          <div className="flex flex-wrap gap-12 sm:gap-16">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Navigation
              </h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Connect
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                  >
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border-default)]">
          <p className="text-xs text-[var(--text-muted)]">
            © {year} {siteConfig.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}
