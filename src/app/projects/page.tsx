import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getOrderedProjects } from "@/lib/projects";
import Badge from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected software engineering projects by Harshal Ahire — full-stack web applications, backend APIs, and applied systems.",
};

export default function ProjectsPage() {
  const orderedProjects = getOrderedProjects();

  return (
    <div className="py-12 sm:py-16 bg-[var(--bg-canvas)]">
      <div className="section-container">
        <div className="mb-12 sm:mb-14">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
            Case Studies
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Selected Projects
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            A collection of software applications and engineering projects
            I&apos;ve worked on, exploring full-stack development, backend
            systems, and applied technology.
          </p>
        </div>

        <div className="space-y-8">
          {orderedProjects.map((project, index) => {
            const isFeatured = index === 0;
            const awardLabel =
              project.badge && project.badge !== "Ongoing"
                ? project.badge
                : undefined;

            return (
              <article
                key={project.slug}
                id={project.slug}
                className={`bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg scroll-mt-24 ${
                  isFeatured ? "p-6 sm:p-10" : "p-6 sm:p-8"
                }`}
              >
                {/* Meta row */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      0{index + 1} / 0{orderedProjects.length}
                    </span>
                    {isFeatured && (
                      <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)]">
                        · Featured
                      </span>
                    )}
                    <Badge
                      variant={
                        project.status === "ongoing" ? "ongoing" : "completed"
                      }
                    >
                      {project.status === "ongoing"
                        ? "IN PROGRESS"
                        : "Completed"}
                    </Badge>
                    {awardLabel && <Badge variant="award">{awardLabel}</Badge>}
                  </div>

                  <span className="text-xs font-mono text-[var(--text-secondary)] bg-[var(--bg-subtle)] border border-[var(--border-default)] px-2.5 py-1 rounded">
                    {project.role}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h2
                  className={`font-bold tracking-tight text-[var(--text-primary)] mb-1 ${
                    isFeatured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                  }`}
                >
                  {project.title}
                </h2>
                <p className="text-xs sm:text-sm font-mono text-[var(--text-muted)] mb-6">
                  {project.subtitle}
                </p>

                {/* Structured Case Study Content */}
                <div
                  className={`grid grid-cols-1 gap-6 ${
                    isFeatured ? "lg:grid-cols-12 lg:gap-8" : ""
                  }`}
                >
                  <div className={isFeatured ? "lg:col-span-6" : ""}>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                      01. Overview
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {project.longDescription}
                    </p>
                  </div>

                  <div
                    className={
                      isFeatured
                        ? "lg:col-span-6 lg:border-l lg:border-[var(--border-default)] lg:pl-8"
                        : ""
                    }
                  >
                    <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                      02.{" "}
                      {project.status === "ongoing"
                        ? "Intended Scope & Current Work"
                        : "Technical Implementation & Key Features"}
                    </h3>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[var(--accent-primary)] mt-1 text-xs leading-none"
                          >
                            —
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Technology Stack */}
                <div className="mt-6 pt-5 border-t border-[var(--border-default)]">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                    03. Technology Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs font-mono text-[var(--text-secondary)] bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-[var(--border-default)]">
                  <div className="flex flex-wrap items-center gap-4">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        id={`github-${project.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-blue)] transition-colors duration-150"
                      >
                        <span>View on GitHub</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {project.status === "ongoing"
                          ? "Repository not public (work in progress)"
                          : "Repository not public"}
                      </span>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
