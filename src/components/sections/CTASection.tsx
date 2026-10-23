"use client";

import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/config";
import { Mail, Github } from "lucide-react";

export default function CTASection() {
  return (
    <section id="cta" className="py-20 sm:py-24 border-t border-[#222936] bg-[#0a0d12]">
      <div className="section-container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-[#11151c] border border-[#222936] rounded-xl p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f0f4f8] tracking-tight mb-3">
              Get in Touch
            </h2>
            <p className="text-sm sm:text-base text-[#94a3b8] max-w-md mx-auto leading-relaxed mb-8">
              Open to full-time engineering roles, internships, and technical collaboration. Feel free to reach out directly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                <Mail className="w-4 h-4" />
                Send Message
              </Button>
              <Button
                href={siteConfig.github}
                variant="secondary"
                size="lg"
                external
                className="w-full sm:w-auto"
              >
                <Github className="w-4 h-4" />
                View GitHub
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#222936] text-xs font-mono text-[#94a3b8]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-[#f0f4f8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded px-1"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
