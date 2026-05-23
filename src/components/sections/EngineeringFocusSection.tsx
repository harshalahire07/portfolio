"use client";

import { FadeIn, Stagger, StaggerItem } from "@/components/ui/Animations";
import { Server, Database, ShieldCheck, Zap, Layers, Network } from "lucide-react";

const focusAreas = [
  {
    icon: Server,
    title: "Scalable Backend Systems",
    description: "Building resilient microservices and monoliths with Django and Next.js, focusing on clean architecture and maintainability."
  },
  {
    icon: Network,
    title: "API Design & Integration",
    description: "Designing RESTful APIs with DRF, emphasizing proper endpoint structure, pagination, filtering, and comprehensive documentation."
  },
  {
    icon: Database,
    title: "Database Architecture",
    description: "Designing normalized PostgreSQL schemas, optimizing query performance with proper indexing, and managing complex relationships."
  },
  {
    icon: ShieldCheck,
    title: "Authentication & Security",
    description: "Implementing secure JWT flows, role-based access control (RBAC), and session management to protect user data and endpoints."
  },
  {
    icon: Zap,
    title: "Real-Time Architecture",
    description: "Engineering low-latency bidirectional communication systems using WebSockets, MQTT, and Redis pub/sub patterns."
  },
  {
    icon: Layers,
    title: "Deployment & Workflows",
    description: "Containerizing applications, configuring CI/CD pipelines, and managing production deployments on platforms like Vercel and cloud VPS."
  }
];

export default function EngineeringFocusSection() {
  return (
    <section id="engineering-focus" className="py-24 bg-[#0a1120]">
      <div className="section-container">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="tag-pill mb-4 inline-block">Engineering Focus</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Architecting <span className="gradient-text">Robust Systems</span>
            </h2>
            <p className="text-slate-500 mt-3 text-sm max-w-xl mx-auto leading-relaxed">
              My engineering approach prioritizes performance, security, and scalable design patterns. I focus on the critical infrastructure that powers user experiences.
            </p>
          </div>
        </FadeIn>

        <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {focusAreas.map((area) => (
            <StaggerItem key={area.title}>
              <div className="glass-card p-6 h-full hover:border-slate-600/80 transition-colors flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-5 border border-indigo-500/20">
                  <area.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{area.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">
                  {area.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
