import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Harshal Ahire regarding internships, graduate developer roles, or full-stack software projects.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 bg-[var(--bg-canvas)]">
      <div className="section-container">
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
            Contact
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            Let&apos;s Connect.
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
            Have an opportunity, project idea, or question? I&apos;d be happy
            to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: verified contact details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg p-6">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-4">
                Direct Contact
              </h2>

              <dl className="space-y-4">
                <div>
                  <dt className="text-xs font-mono text-[var(--text-muted)] mb-1">
                    Email
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors duration-150 break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-mono text-[var(--text-muted)] mb-1">
                    Location
                  </dt>
                  <dd className="text-sm text-[var(--text-secondary)]">
                    {siteConfig.location}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg p-6">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-4">
                Profiles
              </h2>

              <ul className="space-y-3">
                <li>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150"
                  >
                    <span className="font-medium text-[var(--text-primary)]">
                      GitHub
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      @harshalahire07
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150"
                  >
                    <span className="font-medium text-[var(--text-primary)]">
                      LinkedIn
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      @harshal-ahire07
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
