"use client";

import {
  SiPython,
  SiDjango,
  SiFlask,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiTypescript,
  SiJavascript,
  SiGit,
  SiGithub,
  SiLinux,
  SiCplusplus,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import {
  Code,
  Server,
  Database,
  Layers,
  Terminal,
  Radio,
  Sparkles,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";

interface TechItem {
  name: string;
  Icon: IconType | LucideIcon;
}

interface Category {
  title: string;
  icon: LucideIcon;
  colSpan?: string;
  items: TechItem[];
}

const techCategories: Category[] = [
  {
    title: "Languages",
    icon: Code,
    items: [
      { name: "Python", Icon: SiPython },
      { name: "Java", Icon: FaJava },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "C / C++", Icon: SiCplusplus },
    ],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    items: [
      { name: "Django & DRF", Icon: SiDjango },
      { name: "Flask", Icon: SiFlask },
      { name: "REST APIs", Icon: Server },
      { name: "WebSockets", Icon: Radio },
      { name: "SQLAlchemy", Icon: Database },
    ],
  },
  {
    title: "Databases & Storage",
    icon: Database,
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "MySQL", Icon: SiMysql },
      { name: "SQLite", Icon: SiSqlite },
    ],
  },
  {
    title: "Frontend",
    icon: Layers,
    items: [
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "React", Icon: SiReact },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
    ],
  },
  {
    title: "Tools, Systems & AI",
    icon: Terminal,
    colSpan: "md:col-span-2 lg:col-span-2",
    items: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "Linux", Icon: SiLinux },
      { name: "Cohere API & ML", Icon: Sparkles },
      { name: "MQTT Protocol", Icon: Wifi },
    ],
  },
];

export default function TechStackSection() {
  return (
    <section id="tech" className="py-20 sm:py-24 border-t border-[#222936] bg-[#0a0d12]">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono font-medium text-[#94a3b8] uppercase tracking-wider block mb-2">
            Technical Stack
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f0f4f8] tracking-tight">
            Technologies & Tools
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-2.5 max-w-lg mx-auto leading-relaxed">
            Languages, frameworks, databases, and engineering tools utilized across my projects and systems.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {techCategories.map((category) => (
            <div
              key={category.title}
              className={`bg-[#11151c] border border-[#222936] hover:border-[#323d4f] rounded-xl p-5 sm:p-6 transition-colors duration-150 flex flex-col justify-between ${
                category.colSpan || ""
              }`}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#222936]">
                  <category.icon className="w-4 h-4 text-[#3b82f6] flex-shrink-0" />
                  <h3 className="text-sm font-semibold text-[#f0f4f8] tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Badges / Tech items */}
                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#171d26] border border-[#222936] hover:border-[#323d4f] transition-colors text-xs text-[#cbd5e1]"
                    >
                      <tech.Icon className="w-3.5 h-3.5 text-[#94a3b8] flex-shrink-0" />
                      <span className="font-mono text-xs text-[#f0f4f8]">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
