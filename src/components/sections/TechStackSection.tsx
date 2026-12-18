const stackGroups = [
  {
    category: "Backend",
    items: ["Python", "Django", "Django REST Framework", "REST APIs"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export default function TechStackSection() {
  return (
    <section
      id="tech"
      className="py-14 sm:py-20 border-t border-[var(--border-default)] bg-[var(--bg-canvas)]"
    >
      <div className="section-container">
        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
            Core Technologies
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stackGroups.map((group) => (
            <div key={group.category}>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] pb-2 mb-3 border-b border-[var(--border-default)]">
                {group.category}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-[var(--text-primary)] font-medium"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
