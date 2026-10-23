"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/config";
import { ArrowDownToLine, ChevronDown } from "lucide-react";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] md:min-h-screen flex flex-col items-center justify-between overflow-hidden bg-[#0a0d12]"
    >
      {/* Main hero content */}
      <div className="w-full flex-1 flex items-center justify-center section-container pt-24 pb-8 sm:pt-28 sm:pb-12">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-6 sm:gap-7">
          {/* Profile photo with restrained border */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.5,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="relative"
          >
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#222936] p-1 bg-[#11151c]">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/Professional_Image.png"
                  alt="Harshal Ahire"
                  fill
                  sizes="(max-width: 640px) 112px, 128px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Heading and introduction */}
          <div className="space-y-4">
            <motion.h1
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.1,
              }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f0f4f8]"
            >
              Hi, I&apos;m Harshal Ahire.
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.2,
              }}
              className="text-base sm:text-lg text-[#94a3b8] leading-relaxed max-w-xl mx-auto"
            >
              Final-year Computer Science Engineering student building web applications and backend systems. Interested in backend engineering, full-stack development, and practical AI applications with Python, Django, PostgreSQL, and Next.js.
            </motion.p>
          </div>

          {/* Calls to action */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.3,
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto pt-1"
          >
            <Button
              href="/projects"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              View Projects
            </Button>
            <Button
              href={siteConfig.resumeUrl}
              variant="secondary"
              size="lg"
              external
              className="w-full sm:w-auto"
            >
              <ArrowDownToLine className="w-4 h-4" />
              Download Resume
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator - positioned in flex flow at section bottom, eliminating overlap */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: shouldReduceMotion ? 0 : 0.6, duration: 0.4 }}
        className="pb-6 pt-2 flex flex-col items-center justify-center text-[#64748b] hover:text-[#94a3b8] transition-colors z-10"
      >
        <a
          href="#engineering-focus"
          className="flex flex-col items-center gap-1 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] rounded-md p-1"
          aria-label="Scroll down to engineering focus"
        >
          <span className="text-[11px] font-mono tracking-wider text-[#64748b] group-hover:text-[#94a3b8] transition-colors uppercase">
            scroll
          </span>
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { repeat: Infinity, duration: 2, ease: "easeInOut" }
            }
          >
            <ChevronDown className="w-3.5 h-3.5 text-[#64748b] group-hover:text-[#94a3b8] transition-colors" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
