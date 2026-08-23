"use client";

import { useState } from "react";
import { ChevronDown, Briefcase, BookOpen } from "lucide-react";
import { profile } from "@/data/profile";

interface TimelineEntry {
  id: string;
  type: "experience" | "research";
  role: string;
  company: string;
  period: { display: string };
  bullets: string[];
  client?: string;
}

function getTimelineEntries(): TimelineEntry[] {
  const entries: TimelineEntry[] = [
    ...profile.experience.map((exp) => ({
      id: exp.id,
      type: "experience" as const,
      role: exp.role,
      company: exp.company,
      period: exp.period,
      bullets: exp.highlights,
      client: exp.client,
    })),
    {
      id: profile.academicProject.title,
      type: "research" as const,
      role: "Research Project",
      company: profile.academicProject.institution,
      period: { display: profile.academicProject.title },
      bullets: [
        profile.academicProject.summary,
        `Focus areas: ${profile.academicProject.focusAreas.join(", ")}`,
      ],
    },
  ];

  return entries.sort((a, b) => {
    const dateA = a.type === "experience"
      ? profile.experience.find(e => e.id === a.id)?.period.end ?? ""
      : "2026-06";
    const dateB = b.type === "experience"
      ? profile.experience.find(e => e.id === b.id)?.period.end ?? ""
      : "2026-06";
    return dateB.localeCompare(dateA);
  });
}

export function Experience() {
  const entries = getTimelineEntries();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="experience" className="border-t border-line/60 py-20 sm:py-24 animate-fade-in-up">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-in-up">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Experience
          </h2>
        </div>

        <div className="mt-10 relative timeline-container animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <div className="absolute inset-0 w-full pointer-events-none">
            <div className="timeline-line" />
          </div>

          <div className="relative space-y-10 md:space-y-16">
            {entries.map((entry, index) => (
              <article
                key={entry.id}
                className="relative timeline-entry animate-fade-in-up"
                style={{ animationDelay: `${150 + index * 100}ms` }}
              >
                <div className="absolute left-1/2 top-3 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-line bg-background z-10 md:hidden" />
                <div className="absolute left-1/2 top-3 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-line bg-background z-10 hidden md:block" />

                <div className={`timeline-card w-full md:w-1/2 ${entry.type === "research" ? "md:ml-auto md:pl-10" : ""}`}>
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${
                        entry.type === "research"
                          ? "border-signal bg-surface text-signal"
                          : "border-line bg-surface text-ink"
                      }`}>
                        {entry.type === "research" ? (
                          <BookOpen className="h-5 w-5" />
                        ) : (
                          <Briefcase className="h-5 w-5" />
                        )}
                      </span>
                      <div>
                        <h3 className="font-semibold text-ink">{entry.role}</h3>
                        <p className="text-sm text-ink-muted">
                          {entry.company}
                          {entry.client && ` · ${entry.client}`}
                        </p>
                      </div>
                    </div>
                    <p className="mt-2 font-mono text-xs text-ink-faint">
                      {entry.period.display}
                    </p>

                    <button
                      type="button"
                      aria-expanded={expanded === entry.id}
                      aria-controls={`details-${entry.id}`}
                      onClick={() => setExpanded(expanded === entry.id ? null : entry.id)}
                      className="mt-4 flex items-center gap-1.5 rounded-md text-sm font-medium text-signal transition-colors hover:text-signal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      {expanded === entry.id ? "Hide details" : "Show details"}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${expanded === entry.id ? "rotate-180" : ""}`}
                      />
                    </button>

                    <div
                      id={`details-${entry.id}`}
                      className="expandable-content"
                      role="region"
                      aria-label={`${entry.role} details`}
                      aria-hidden={expanded !== entry.id}
                    >
                      <div className="expandable-inner space-y-2 pt-2">
                        <ul className="space-y-2 pl-5 list-disc text-sm text-ink-muted">
                          {entry.bullets.map((bullet, i) => (
                            <li key={i}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}