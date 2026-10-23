"use client";

import { Trophy } from "lucide-react";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 sm:py-24 border-t border-[#222936] bg-[#0a0d12]">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono font-medium text-[#94a3b8] uppercase tracking-wider block mb-2">
            Recognition
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f0f4f8] tracking-tight">
            Honors & Achievements
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-2.5 max-w-lg mx-auto leading-relaxed">
            Verified competitive awards and technical milestones.
          </p>
        </div>

        {/* Achievement Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-[#11151c] border border-[#222936] hover:border-[#323d4f] rounded-xl p-6 sm:p-8 transition-colors duration-150">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#171d26] border border-[#222936] flex items-center justify-center flex-shrink-0 text-[#3b82f6]">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="text-lg font-semibold text-[#f0f4f8] tracking-tight">
                    1st Prize — IoT Tech Fest
                  </h3>
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-medium text-[#cbd5e1] bg-[#171d26] border border-[#222936]">
                    2024
                  </span>
                </div>
                <p className="text-xs font-mono text-[#94a3b8]">
                  Smart Hydroponics IoT System · College Technical Festival
                </p>
              </div>
            </div>

            <p className="text-sm text-[#cbd5e1] leading-relaxed mb-5">
              Awarded First Prize among 40+ competing student teams for engineering an automated Smart Hydroponics IoT System. Demonstrated real-time sensor telemetry (pH, temperature, humidity) from ESP32 edge microcontrollers over MQTT to a centralized Django backend, triggering threshold-based automated relay controls.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#222936]">
              {[
                "IoT Architecture",
                "ESP32",
                "MQTT",
                "Django",
                "Real-Time Systems",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs font-mono text-[#cbd5e1] bg-[#171d26] border border-[#222936] rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
