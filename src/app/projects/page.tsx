import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { Github, ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Detailed breakdown of projects built by Harshal Ahire — including full-stack platforms, healthcare diagnostic systems, and IoT architecture.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#0a0d12]">
      <div className="section-container">
        {/* Navigation & Header */}
        <div className="mb-12 sm:mb-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94a3b8] hover:text-[#f0f4f8] transition-colors mb-8 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded px-1"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <span className="text-xs font-mono font-medium text-[#94a3b8] uppercase tracking-wider block mb-2">
            Engineering Case Studies
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f0f4f8] tracking-tight mb-3">
            Projects & Systems
          </h1>
          <p className="text-sm sm:text-base text-[#94a3b8] max-w-xl leading-relaxed">
            Technical breakdowns of system architecture, implementation decisions, database designs, and problem statements.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-6 sm:space-y-8">
          {projects.map((project, i) => (
            <article
              key={project.slug}
              id={project.slug}
              className="bg-[#11151c] border border-[#222936] hover:border-[#323d4f] rounded-xl p-6 sm:p-8 transition-colors duration-150"
            >
              {/* Meta row: Index, Badge, Role */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#64748b]">
                    0{i + 1} / 0{projects.length}
                  </span>
                  {project.badge && (
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-medium text-[#cbd5e1] bg-[#171d26] border border-[#222936]">
                      {project.badge}
                    </span>
                  )}
                </div>

                <div className="text-xs font-mono text-[#94a3b8] bg-[#171d26] border border-[#222936] px-2.5 py-1 rounded">
                  Role: {project.role}
                </div>
              </div>

              {/* Title & Subtitle */}
              <h2 className="text-2xl sm:text-3xl font-bold text-[#f0f4f8] tracking-tight mb-1">
                {project.title}
              </h2>
              <p className="text-xs sm:text-sm font-mono text-[#94a3b8] mb-5">
                {project.subtitle}
              </p>

              {/* Long Description / Problem Context */}
              <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed mb-6">
                {project.longDescription}
              </p>

              {/* Key Implementation Highlights */}
              <div className="mb-6">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#94a3b8] mb-3">
                  Key Implementations & Architecture
                </h3>
                <div className="space-y-2">
                  {project.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#cbd5e1] leading-relaxed"
                    >
                      <span className="text-[#3b82f6] select-none mt-0.5 text-xs font-bold">
                        ▸
                      </span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Stack Tags */}
              <div className="mb-6">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#94a3b8] mb-2.5">
                  Technical Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono text-[#cbd5e1] bg-[#171d26] border border-[#222936] rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[#222936]">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`github-${project.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[#171d26] border border-[#222936] text-[#cbd5e1] hover:text-[#f0f4f8] hover:border-[#323d4f] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
                  >
                    <Github className="w-4 h-4 text-[#94a3b8]" />
                    View on GitHub
                  </a>
                ) : (
                  <span className="text-xs font-mono text-[#64748b]">
                    Code not publicly available
                  </span>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[#f0f4f8] text-[#0a0d12] hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
