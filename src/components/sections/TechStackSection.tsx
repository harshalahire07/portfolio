"use client";

import { FadeIn, Stagger, StaggerItem } from "@/components/ui/Animations";
import { motion } from "framer-motion";
import {
  SiPython,
  SiDjango,
  SiPostgresql,
  SiMysql,
  SiTypescript,
  SiJavascript,
  SiGit,
  SiGithub,
  SiLinux,
  SiCplusplus,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiFirebase,
  SiDocker,
} from "react-icons/si";
import { FaJava, FaC } from "react-icons/fa6";
import { Database, Server, Layout, Wrench } from "lucide-react";
import type { IconType } from "react-icons";

interface Tech {
  name: string;
  Icon: IconType | any;
  color: string;
  iconColor: string;
}

interface Category {
  title: string;
  icon: any;
  items: Tech[];
}

const techCategories: Category[] = [
  {
    title: "Backend",
    icon: Server,
    items: [
      { name: "Python", Icon: SiPython, color: "from-yellow-500/15 to-blue-500/15", iconColor: "#3776ab" },
      { name: "Django", Icon: SiDjango, color: "from-emerald-500/15 to-green-500/15", iconColor: "#0c4b33" },
      { name: "REST APIs", Icon: Server, color: "from-blue-500/15 to-indigo-500/15", iconColor: "#6366f1" },
      { name: "Java", Icon: FaJava, color: "from-red-600/15 to-orange-500/15", iconColor: "#f89820" },
      { name: "C++", Icon: SiCplusplus, color: "from-violet-600/15 to-blue-600/15", iconColor: "#9C7DD1" },
      { name: "C", Icon: FaC, color: "from-blue-700/15 to-indigo-600/15", iconColor: "#6393C8" },
    ]
  },
  {
    title: "Databases",
    icon: Database,
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "from-blue-600/15 to-sky-500/15", iconColor: "#336791" },
      { name: "MySQL", Icon: SiMysql, color: "from-orange-500/15 to-yellow-500/15", iconColor: "#4479a1" },
      { name: "Firebase", Icon: SiFirebase, color: "from-yellow-500/15 to-orange-500/15", iconColor: "#FFCA28" },
    ]
  },
  {
    title: "Frontend",
    icon: Layout,
    items: [
      { name: "Next.js", Icon: SiNextdotjs, color: "from-slate-600/15 to-slate-400/15", iconColor: "#ffffff" },
      { name: "React", Icon: SiReact, color: "from-cyan-500/15 to-blue-500/15", iconColor: "#61DAFB" },
      { name: "TypeScript", Icon: SiTypescript, color: "from-blue-500/15 to-indigo-500/15", iconColor: "#3178c6" },
      { name: "JavaScript", Icon: SiJavascript, color: "from-yellow-400/15 to-amber-500/15", iconColor: "#f7df1e" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "from-cyan-400/15 to-blue-500/15", iconColor: "#38B2AC" },
    ]
  },
  {
    title: "Tools & Architecture",
    icon: Wrench,
    items: [
      { name: "Git", Icon: SiGit, color: "from-red-500/15 to-orange-500/15", iconColor: "#f05032" },
      { name: "GitHub", Icon: SiGithub, color: "from-slate-500/15 to-gray-500/15", iconColor: "#e6edf3" },
      { name: "Linux", Icon: SiLinux, color: "from-slate-400/15 to-yellow-400/15", iconColor: "#fcc624" },
      { name: "WebSockets", Icon: Server, color: "from-purple-500/15 to-pink-500/15", iconColor: "#a855f7" },
    ]
  }
];

export default function TechStackSection() {
  return (
    <section id="tech" className="py-24">
      <div className="section-container">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="tag-pill mb-4 inline-block">Tech Stack</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Engineering <span className="gradient-text">Arsenal</span>
            </h2>
            <p className="text-slate-500 mt-3 text-sm max-w-md mx-auto">
              Technologies I use to build, ship, and maintain production systems.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {techCategories.map((category, catIndex) => (
            <FadeIn key={category.title} delay={catIndex * 0.1}>
              <div className="glass-card p-6 border border-slate-800/60 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-slate-800/80 flex items-center justify-center border border-slate-700/50">
                    <category.icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-200">{category.title}</h3>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {category.items.map((tech) => (
                    <motion.div
                      key={tech.name}
                      whileHover={{ y: -2, scale: 1.02 }}
                      transition={{ duration: 0.15 }}
                      className={`bg-gradient-to-br ${tech.color} border border-slate-700/40 rounded-xl p-3 flex flex-col items-center gap-2 cursor-default hover:border-slate-600/80 transition-colors`}
                    >
                      <tech.Icon
                        className="w-6 h-6 flex-shrink-0"
                        style={{ color: tech.iconColor }}
                      />
                      <span className="text-xs font-medium text-slate-300 text-center leading-tight">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
