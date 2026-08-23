"use client";

import { useState, FormEvent } from "react";
import { Mail, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { PhoneDropdown } from "@/components/phone-dropdown";
import { profile } from "@/data/profile";

interface FormData {
  name: string;
  email: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length > 100) return "Name must be 100 characters or less";
        break;
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Enter a valid email address";
        break;
      case "message":
        if (!value.trim()) return "Message is required";
        if (value.trim().length < 10) return "Message must be at least 10 characters";
        if (value.trim().length > 5000) return "Message must be 5000 characters or less";
        break;
    }
    return undefined;
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    const error = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    const error = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: FormErrors = {};
    let hasErrors = false;

    Object.keys(formData).forEach((key) => {
      if (key !== "website") {
        const error = validateField(key, formData[key as keyof FormData]);
        if (error) {
          newErrors[key as keyof FormErrors] = error;
          hasErrors = true;
        }
      }
    });

    if (formData.website.trim() !== "") {
      setStatus("error");
      setErrorMessage("Spam detected");
      return;
    }

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          website: formData.website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setFormData({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="border-t border-line/60 py-20 sm:py-24 animate-fade-in-up" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-in-up">
          <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Contact
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <div>
            <h3 className="text-lg font-semibold text-ink">Send a message</h3>
            <p className="mt-2 text-sm text-ink-muted">
              I typically respond within 1-2 business days. All fields are required.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-ink mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={status === "submitting"}
                  className={`w-full rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder-ink-faint transition-colors focus:outline-none focus:ring-2 focus:ring-signal/40 ${
                    errors.name ? "border-red-500/50 focus:border-red-500" : "border-line hover:border-signal/30"
                  }`}
                  placeholder="Your name"
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-sm text-red-500" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={status === "submitting"}
                  className={`w-full rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder-ink-faint transition-colors focus:outline-none focus:ring-2 focus:ring-signal/40 ${
                    errors.email ? "border-red-500/50 focus:border-red-500" : "border-line hover:border-signal/30"
                  }`}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-sm text-red-500" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-ink mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={status === "submitting"}
                  rows={5}
                  className={`w-full rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder-ink-faint transition-colors focus:outline-none focus:ring-2 focus:ring-signal/40 resize-y min-h-[120px] ${
                    errors.message ? "border-red-500/50 focus:border-red-500" : "border-line hover:border-signal/30"
                  }`}
                  placeholder="What can I help you with?"
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "message-error" : "message-hint"}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1.5 text-sm text-red-500" role="alert">
                    {errors.message}
                  </p>
                ) : (
                  <p id="message-hint" className="mt-1.5 text-xs text-ink-faint">
                    10-5000 characters
                  </p>
                )}
              </div>

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: "none" }}
                value={formData.website}
                onChange={handleChange}
              />

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-background bg-signal border border-signal rounded-lg transition-colors hover:bg-signal-bright hover:border-signal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send message
                  </>
                )}
              </button>

              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="mt-4 flex items-center gap-2 text-sm"
              >
                {status === "success" && (
                  <div className="flex items-center gap-2 text-green-500">
                    <CheckCircle className="h-5 w-5 shrink-0" />
                    <span>Message sent! I&apos;ll get back to you soon.</span>
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-500">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </div>
            </form>
          </div>

          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "150ms" }}>
            <div className="rounded-xl border border-line bg-surface p-6">
              <h3 className="text-lg font-semibold text-ink">Direct contact</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Prefer email or a quick call? Reach me directly:
              </p>

              <div className="mt-5 space-y-4">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-background border border-line transition-colors hover:border-signal/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-signal/10 text-signal">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-ink-faint">Email</p>
                    <p className="text-sm font-medium text-ink hover:text-signal transition-colors">
                      {profile.contact.email}
                    </p>
                  </div>
                </a>

                <PhoneDropdown variant="card" />
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface p-6 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <h3 className="text-lg font-semibold text-ink">Location</h3>
              <address className="mt-2 text-sm text-ink-muted not-italic">
                {profile.contact.location}
              </address>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}