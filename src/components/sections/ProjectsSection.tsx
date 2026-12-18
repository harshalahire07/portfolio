import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getOrderedProjects } from "@/lib/projects";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/ui/ProjectCard";

export default function ProjectsSection() {
  const orderedProjects = getOrderedProjects();
  const [featuredProject, ...otherProjects] = orderedProjects;
  const secondaryProjects = otherProjects.slice(0, 2);
  const compactProjects = otherProjects.slice(2);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-t border-[var(--border-default)] bg-[var(--bg-canvas)]"
    >
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Selected Projects
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Projects
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 max-w-lg">
              Full-stack web applications, backend APIs, and applied systems.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-blue)] transition-colors duration-150 self-start sm:self-auto"
          >
            <span>All case studies</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 01. Featured Project: BookFlow */}
        {featuredProject && (
          <article className="bg-[var(--bg-surface)] border border-[var(--border-default)] hover:border-[var(--border-strong)] rounded-lg p-6 sm:p-8 mb-6 transition-colors duration-150">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] mb-1">
                  Featured Project · 01
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight">
                  {featuredProject.title}
                </h3>
                <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                  {featuredProject.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {featuredProject.badge && (
                  <Badge variant="award">{featuredProject.badge}</Badge>
                )}
                <Badge
                  variant={
                    featuredProject.status === "ongoing"
                      ? "ongoing"
                      : "completed"
                  }
                >
                  {featuredProject.status === "ongoing"
                    ? "IN PROGRESS"
                    : "Completed"}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {featuredProject.longDescription}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {featuredProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-xs font-mono text-[var(--text-secondary)] bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-default)] lg:pl-6">
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                  Key Implementation
                </p>
                <ul className="space-y-1.5">
                  {featuredProject.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[var(--accent-primary)] mt-0.5"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-[var(--border-default)] flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/projects#${featuredProject.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-blue)] transition-colors duration-150"
              >
                <span>Read Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-4">
                {featuredProject.live && (
                  <a
                    href={featuredProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {featuredProject.github && (
                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {/* 02 & 03. Secondary Projects: EdgeMakers & AI Document Verification */}
        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {secondaryProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                title={project.title}
                subtitle={project.subtitle}
                description={project.description}
                tech={project.tech}
                status={project.status}
                award={
                  project.badge && project.badge !== "Ongoing"
                    ? project.badge
                    : undefined
                }
                caseStudyHref={`/projects#${project.slug}`}
                githubUrl={project.github}
                liveUrl={project.live}
              />
            ))}
          </div>
        )}

        {/* 04 & 05. Compact Projects: Dr. Precaution & Smart Hydroponics */}
        {compactProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {compactProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                title={project.title}
                subtitle={project.subtitle}
                description={project.description}
                tech={project.tech.slice(0, 5)}
                status={project.status}
                award={
                  project.badge && project.badge !== "Ongoing"
                    ? project.badge
                    : undefined
                }
                caseStudyHref={`/projects#${project.slug}`}
                githubUrl={project.github}
                liveUrl={project.live}
                className="p-5"
              />
            ))}
          </div>
        )}

        <div>
          <Button href="/projects" variant="secondary" size="md">
            <span>View All Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
