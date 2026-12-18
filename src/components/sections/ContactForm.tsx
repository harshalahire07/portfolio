"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";

interface FormState {
  name: string;
  email: string;
  message: string;
  website: string;
}

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Something went wrong. Please try again.",
        );
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Unexpected error.");
    }
  };

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-[var(--text-primary)] tracking-tight mb-6">
        Send a Message
      </h2>

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center text-center py-10 gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-[#059669]" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[var(--text-primary)] mb-1.5">
              Message Sent
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Thanks for reaching out. I&apos;ll get back to you as soon as I
              can.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-blue)] transition-colors duration-150 mt-2 cursor-pointer"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Honeypot field for basic bot filtering */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={120}
              placeholder="Your name"
              className="w-full bg-[var(--bg-canvas)] border border-[var(--border-default)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-bg)] transition-colors duration-150"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              maxLength={254}
              placeholder="you@example.com"
              className="w-full bg-[var(--bg-canvas)] border border-[var(--border-default)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-bg)] transition-colors duration-150"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              minLength={10}
              maxLength={1000}
              rows={5}
              placeholder="Tell me a bit about the opportunity or project..."
              className="w-full bg-[var(--bg-canvas)] border border-[var(--border-default)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-bg)] transition-colors duration-150 resize-y"
            />
            <div className="text-right text-xs font-mono text-[var(--text-muted)] mt-1">
              {form.message.length}/1000
            </div>
          </div>

          {status === "error" && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA]"
            >
              <AlertCircle className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#B91C1C]">{errorMsg}</p>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            disabled={status === "loading"}
            size="lg"
            className="w-full"
            id="contact-submit"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
