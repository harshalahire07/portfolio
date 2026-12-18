import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="py-24 sm:py-32 bg-[var(--bg-canvas)]">
      <div className="section-container">
        <div className="max-w-lg mx-auto text-center">
          <p className="text-sm font-mono font-medium text-[var(--accent-primary)] mb-3">
            404
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
            This page doesn&apos;t seem to exist.
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-8">
            The page may have moved or the link may be incorrect.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              href="/"
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              Return Home
            </Button>
            <Button
              href="/projects"
              variant="secondary"
              size="md"
              className="w-full sm:w-auto"
            >
              View Projects
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
