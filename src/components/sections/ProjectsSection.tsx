"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/lib/projects";
import { ArrowUpRight, Github } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-[#222936] bg-[#0a0d12]">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono font-medium text-[#94a3b8] uppercase tracking-wider block mb-2">
            Selected Work
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f0f4f8] tracking-tight">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-2.5 max-w-lg mx-auto leading-relaxed">
            Production-grade web applications, backend services, and distributed systems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.15 }}
              className="bg-[#11151c] border border-[#222936] hover:border-[#323d4f] rounded-xl p-6 flex flex-col justify-between transition-colors duration-150"
            >
              <div>
                {/* Header row: Index/Badge & Title */}
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-xs font-mono text-[#64748b] block mb-1">
                      0{i + 1}
                    </span>
                    <h3 className="text-lg font-semibold text-[#f0f4f8] tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  {project.badge && (
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-medium text-[#cbd5e1] bg-[#171d26] border border-[#222936] flex-shrink-0">
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Subtitle */}
                <p className="text-xs font-mono text-[#94a3b8] mb-3">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm text-[#cbd5e1] leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technical Stack Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-xs font-mono text-[#cbd5e1] bg-[#171d26] border border-[#222936] rounded"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="px-2 py-0.5 text-xs font-mono text-[#94a3b8] bg-[#171d26] border border-[#222936] rounded">
                      +{project.tech.length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-3.5 border-t border-[#222936] flex items-center justify-between mt-auto">
                <Link
                  href={`/projects#${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#cbd5e1] hover:text-[#f0f4f8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded px-1"
                >
                  Case Study
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94a3b8]" />
                </Link>

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#cbd5e1] hover:text-[#f0f4f8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded px-1"
                  >
                    <Github className="w-3.5 h-3.5 text-[#94a3b8]" />
                    Source Code
                  </a>
                ) : (
                  <span className="text-xs font-mono text-[#64748b]">
                    Code not public
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Action */}
        <div className="text-center pt-2">
          <Button href="/projects" variant="secondary" size="md">
            View All Projects
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
