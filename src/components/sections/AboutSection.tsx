export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-t border-[var(--border-default)] bg-[var(--bg-canvas)]"
    >
      <div className="section-container">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
            About &amp; Education
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Background
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Narrative */}
          <div className="md:col-span-7 space-y-4 text-base text-[var(--text-secondary)] leading-relaxed">
            <p>
              I&apos;m a final-year Computer Science Engineering student
              interested in full-stack development and building practical
              software applications.
            </p>
            <p>
              I enjoy working across the development process, from designing
              backend APIs and relational database structures to building
              responsive user interfaces.
            </p>
            <p>
              My current focus is strengthening my skills in Python, Django,
              React, and Next.js while working on projects that solve practical
              problems.
            </p>
          </div>

          {/* Right column: Education (structured so a natural portrait can be placed above it later without layout changes) */}
          <div className="md:col-span-5">
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Education
              </p>

              <h3 className="text-base font-semibold text-[var(--text-primary)] tracking-tight">
                B.Tech in Computer Science Engineering
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                Pimpri Chinchwad University, Pune
              </p>
              <p className="text-xs font-mono text-[var(--text-muted)] mt-1 mb-5">
                2023 – 2027
              </p>

              <div className="pt-4 border-t border-[var(--border-default)] grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-mono text-[var(--text-muted)]">
                    Cumulative CGPA
                  </span>
                  <span className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">
                    9.01
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-mono text-[var(--text-muted)]">
                    Semester VII SGPA
                  </span>
                  <span className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">
                    9.43
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
