"use client";

import { Server, ShieldCheck, Database, Cpu } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-[#222936] bg-[#0a0d12]">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono font-medium text-[#94a3b8] uppercase tracking-wider block mb-2">
            Background
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f0f4f8] tracking-tight">
            About Me
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-2.5 max-w-lg mx-auto leading-relaxed">
            Engineering foundation, practical development experience, and technical focus areas.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid md:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          {/* Narrative Column */}
          <div className="md:col-span-7 space-y-4 text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
            <p>
              I am a final-year Computer Science Engineering student (B.Tech, 2023–2027) at Pimpri Chinchwad University, focused on backend engineering, full-stack web applications, and practical machine learning integration.
            </p>
            <p>
              My development work emphasizes building resilient RESTful APIs, designing normalized relational schemas, and implementing secure authentication pipelines. I work extensively with Python, Django, Flask, PostgreSQL, and Next.js, prioritizing clean architecture, maintainability, and data integrity over unnecessary complexity.
            </p>
            <p>
              During my full-stack web developer internship at <span className="text-[#f0f4f8] font-medium">SPARD Technologies</span>, I engineered production-oriented endpoints with Django REST Framework, implemented role-based access controls, and integrated frontend-backend workflows using Git-driven collaboration.
            </p>
            <p>
              I enjoy tackling complex data workflows, optimizing database queries, and exploring applied AI capabilities like LLM-assisted inference and real-time telemetry streaming.
            </p>
          </div>

          {/* Structured Focus Areas Column */}
          <div className="md:col-span-5 space-y-3">
            {[
              {
                icon: Server,
                title: "Backend Architecture",
                desc: "RESTful API design, normalized PostgreSQL & SQLite schemas, and service-layer patterns with Django & Flask.",
              },
              {
                icon: ShieldCheck,
                title: "Authentication & Security",
                desc: "Token-based JWT flows, Role-Based Access Control (RBAC), input validation, and session management.",
              },
              {
                icon: Database,
                title: "Relational Data Modeling",
                desc: "ACID-compliant schemas, query optimization via ORMs (Django ORM, SQLAlchemy), and indexing strategies.",
              },
              {
                icon: Cpu,
                title: "Applied AI & Real-Time",
                desc: "Contextual LLM integration (Cohere API), ML diagnostic classification, and low-latency WebSocket / MQTT streams.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-[#11151c] border border-[#222936] hover:border-[#323d4f] transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <item.icon className="w-4 h-4 text-[#3b82f6] flex-shrink-0" />
                  <h3 className="font-semibold text-[#f0f4f8] text-sm tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed pl-6">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
