import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const index = blogPosts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const post = blogPosts[index];
  const prevPost = index > 0 ? blogPosts[index - 1] : null;
  const nextPost = index < blogPosts.length - 1 ? blogPosts[index + 1] : null;

  return (
    <div className="py-12 sm:py-16 bg-[var(--bg-canvas)]">
      <div className="section-container">
        <article className="max-w-[740px] mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>

          <header className="pb-8 mb-8 border-b border-[var(--border-default)]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--text-muted)] mb-3">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight mb-4">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-5">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div
            className="prose prose-sm sm:prose-base max-w-none
              prose-headings:font-bold prose-headings:tracking-tight
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-3
              prose-p:leading-relaxed prose-li:leading-relaxed
              prose-pre:p-4 sm:prose-pre:p-5 prose-pre:text-xs sm:prose-pre:text-sm prose-pre:leading-relaxed prose-pre:font-mono
              prose-a:no-underline hover:prose-a:underline"
          >
            <BlogContent content={post.content} />
          </div>

          <nav
            aria-label="Article navigation"
            className="mt-14 pt-8 border-t border-[var(--border-default)] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="group inline-flex flex-col items-start gap-1"
                >
                  <span className="text-xs font-mono text-[var(--text-muted)] inline-flex items-center gap-1">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors duration-150">
                    {prevPost.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All articles</span>
                </Link>
              )}
            </div>

            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group inline-flex flex-col items-start sm:items-end gap-1 sm:text-right"
              >
                <span className="text-xs font-mono text-[var(--text-muted)] inline-flex items-center gap-1">
                  Next
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors duration-150">
                  {nextPost.title}
                </span>
              </Link>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}

/**
 * Simple markdown-to-JSX renderer for blog content.
 * Handles: headings, code blocks, inline code, bold, lists, paragraphs.
 */
function BlogContent({ content }: { content: string }) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.trimStart().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trimStart().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={key++}>
          <code className={lang ? `language-${lang}` : undefined}>
            {codeLines.join("\n")}
          </code>
        </pre>,
      );
      i++;
      continue;
    }

    // H2
    if (line.startsWith("## ")) {
      elements.push(<h2 key={key++}>{inlineMarkdown(line.slice(3))}</h2>);
      i++;
      continue;
    }

    // H3
    if (line.startsWith("### ")) {
      elements.push(<h3 key={key++}>{inlineMarkdown(line.slice(4))}</h3>);
      i++;
      continue;
    }

    // List item
    if (line.match(/^(\d+\.|-)[ ]/)) {
      const listItems: string[] = [];
      const isOrdered = line.match(/^\d+\./);
      while (
        i < lines.length &&
        (lines[i].match(/^(\d+\.|-)[ ]/) || lines[i].startsWith("   "))
      ) {
        listItems.push(
          lines[i].replace(/^(\d+\.|-)[ ]/, "").replace(/^   /, ""),
        );
        i++;
      }
      const Tag = isOrdered ? "ol" : "ul";
      elements.push(
        <Tag key={key++}>
          {listItems.map((item, idx) => (
            <li key={idx}>{inlineMarkdown(item)}</li>
          ))}
        </Tag>,
      );
      continue;
    }

    // Empty line
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Paragraph
    elements.push(<p key={key++}>{inlineMarkdown(line)}</p>);
    i++;
  }

  return <>{elements}</>;
}

function inlineMarkdown(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}
