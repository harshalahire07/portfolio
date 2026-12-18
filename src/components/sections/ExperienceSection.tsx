export default function ExperienceSection() {
  const responsibilities = [
    "Built and tested RESTful API endpoints using Django REST Framework and Postman.",
    "Implemented token-based authentication workflows and role-based access control (RBAC).",
    "Designed normalized PostgreSQL schemas to support relational data workflows.",
    "Collaborated with team members using Git and GitHub for version control and code reviews.",
  ];

  const tech = [
    "Python",
    "Django",
    "Django REST Framework",
    "PostgreSQL",
    "REST APIs",
    "Git",
    "GitHub",
  ];

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-t border-[var(--border-default)] bg-[var(--bg-canvas)]"
    >
      <div className="section-container">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
            Experience
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Work Experience
          </h2>
        </div>

        <article className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
            {/* Left metadata column */}
            <div className="md:col-span-4">
              <p className="text-xs font-mono text-[var(--text-muted)]">
                January 2026 – April 2026
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                India · Remote / Hybrid
              </p>
            </div>

            {/* Right details column */}
            <div className="md:col-span-8">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">
                Full Stack Web Developer Intern
              </h3>
              <p className="text-sm font-medium text-[var(--accent-primary)] mt-0.5 mb-4">
                SPARD Technologies
              </p>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                Contributed to full-stack web application development and backend
                services using Django and PostgreSQL, focusing on REST API
                design, authentication workflows, and Git-based team
                collaboration.
              </p>

              <ul className="space-y-2 mb-5">
                {responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[var(--accent-primary)] mt-1 text-xs leading-none"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-default)]">
                {tech.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 text-xs font-mono text-[var(--text-secondary)] bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
