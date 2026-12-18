import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes, explanations, and practical learnings on Python, Django, REST APIs, IoT systems, and PostgreSQL by Harshal Ahire.",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <div className="py-12 sm:py-16 bg-[var(--bg-canvas)]">
      <div className="section-container">
        <div className="max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="mb-12">
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Engineering Journal
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
              Writing &amp; Notes
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Notes, explanations, and practical learnings from my journey in
              software development.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-default)] border-t border-b border-[var(--border-default)]">
            {blogPosts.map((post) => (
              <article key={post.slug} className="py-7">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)] rounded"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--text-muted)] mb-2">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors duration-150 leading-snug mb-2">
                      {post.title}
                    </h2>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] flex-shrink-0 mt-1 transition-colors duration-150" />
                  </div>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-3">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span key={tag} className="tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <p className="text-sm text-[var(--text-muted)] mt-8">
            More notes on backend engineering and web development will be added
            over time.
          </p>
        </div>
      </div>
    </div>
  );
}
