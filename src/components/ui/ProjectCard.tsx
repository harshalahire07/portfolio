import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Badge from "@/components/ui/Badge";

export interface ProjectCardProps {
  title: string;
  subtitle?: string;
  description: string;
  tech: string[];
  status?: "completed" | "ongoing";
  award?: string;
  thumbnail?: {
    src: string;
    alt: string;
  };
  caseStudyHref?: string;
  githubUrl?: string | null;
  liveUrl?: string;
  className?: string;
}

export default function ProjectCard({
  title,
  subtitle,
  description,
  tech,
  status,
  award,
  thumbnail,
  caseStudyHref,
  githubUrl,
  liveUrl,
  className = "",
}: ProjectCardProps) {
  return (
    <article
      className={`bg-[var(--bg-surface)] border border-[var(--border-default)] hover:border-[var(--border-strong)] rounded-lg p-6 flex flex-col justify-between transition-colors duration-150 ${className}`}
    >
      <div>
        {thumbnail && (
          <div className="relative w-full aspect-video mb-4 rounded-md overflow-hidden border border-[var(--border-default)] bg-[var(--bg-subtle)]">
            <Image
              src={thumbnail.src}
              alt={thumbnail.alt}
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        )}

        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {award && <Badge variant="award">{award}</Badge>}
            {status === "ongoing" && <Badge variant="ongoing">IN PROGRESS</Badge>}
            {status === "completed" && (
              <Badge variant="completed">Completed</Badge>
            )}
          </div>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          {description}
        </p>

        {tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {tech.map((item) => (
              <span
                key={item}
                className="px-2 py-0.5 text-xs font-mono text-[var(--text-secondary)] bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>

      {(caseStudyHref || githubUrl || liveUrl) && (
        <div className="pt-3.5 border-t border-[var(--border-default)] flex flex-wrap items-center justify-between gap-3 mt-auto">
          {caseStudyHref ? (
            <Link
              href={caseStudyHref}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:text-[var(--accent-blue)] transition-colors duration-150"
            >
              <span>Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-4">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
              >
                <span>Live</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              githubUrl === null && (
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Private repo
                </span>
              )
            )}
          </div>
        </div>
      )}
    </article>
  );
}
