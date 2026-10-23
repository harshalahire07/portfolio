"use client";

import { Calendar, MapPin } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-t border-[#222936] bg-[#0a0d12]">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono font-medium text-[#94a3b8] uppercase tracking-wider block mb-2">
            History
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f0f4f8] tracking-tight">
            Experience & Education
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-2.5 max-w-lg mx-auto leading-relaxed">
            Professional internship background and computer science academic foundation.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l border-[#222936] ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-10">
            {/* Experience Entry: SPARD Technologies */}
            <div className="relative">
              {/* Timeline dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#3b82f6] border-2 border-[#0a0d12]" />

              <div className="bg-[#11151c] border border-[#222936] hover:border-[#323d4f] rounded-xl p-6 transition-colors duration-150">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#f0f4f8] tracking-tight">
                      Full Stack Web Developer Intern
                    </h3>
                    <p className="text-sm font-medium text-[#3b82f6] mt-0.5">
                      SPARD Technologies
                    </p>
                  </div>

                  <div className="flex flex-col gap-1 text-xs font-mono text-[#94a3b8] sm:text-right">
                    <div className="flex items-center gap-1.5 sm:justify-end">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Jan 2026 – Apr 2026</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:justify-end">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>India (Remote / Hybrid)</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-[#cbd5e1] leading-relaxed mb-4">
                  Contributed to full-stack web application development and backend architecture, engineering RESTful services and relational database workflows using Django and PostgreSQL. Focused on clean API design, authentication pipelines, and Git-driven collaboration.
                </p>

                {/* Key Responsibilities */}
                <div className="space-y-2 mb-5">
                  {[
                    "Engineered and validated RESTful endpoints using Django REST Framework and Postman",
                    "Implemented secure token-based authentication workflows and role-based access control (RBAC)",
                    "Designed normalized PostgreSQL schemas to maintain transactional data integrity",
                    "Collaborated with engineering team members using Git and GitHub for version control and code reviews",
                  ].map((responsibility) => (
                    <div
                      key={responsibility}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#cbd5e1] leading-relaxed"
                    >
                      <span className="text-[#3b82f6] select-none mt-0.5 text-xs font-bold">
                        ▸
                      </span>
                      <span>{responsibility}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#222936]">
                  {[
                    "Python",
                    "Django",
                    "DRF",
                    "PostgreSQL",
                    "REST APIs",
                    "Git",
                    "GitHub",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs font-mono text-[#cbd5e1] bg-[#171d26] border border-[#222936] rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Education Entry */}
            <div className="relative">
              {/* Timeline dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#94a3b8] border-2 border-[#0a0d12]" />

              <div className="bg-[#11151c] border border-[#222936] hover:border-[#323d4f] rounded-xl p-6 transition-colors duration-150">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#f0f4f8] tracking-tight">
                      B.Tech in Computer Science & Engineering
                    </h3>
                    <p className="text-sm text-[#94a3b8] mt-0.5">
                      Pimpri Chinchwad University
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#94a3b8]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>2023 – 2027</span>
                  </div>
                </div>

                <p className="text-sm text-[#cbd5e1] leading-relaxed mb-4">
                  Core coursework in Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, and Software Engineering.
                </p>

                {/* CGPA Indicators */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-[#222936] text-xs font-mono text-[#94a3b8]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                    <span>
                      FY CGPA:{" "}
                      <span className="text-[#f0f4f8] font-semibold">8.26</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                    <span>
                      SY CGPA:{" "}
                      <span className="text-[#f0f4f8] font-semibold">8.80</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                    <span>
                      TY CGPA:{" "}
                      <span className="text-[#f0f4f8] font-semibold">8.94</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
