"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X, ExternalLink, ChevronDown } from "lucide-react";
import { profile } from "@/data/profile";
import type { ProjectCategory } from "@/types";

const CATEGORIES: { id: ProjectCategory | "All"; label: string }[] = [
  { id: "All", label: "All" },
  { id: "Research", label: "Research" },
  { id: "Infrastructure", label: "Infrastructure" },
  { id: "Software", label: "Software" },
];

const categoryColors: Record<ProjectCategory, string> = {
  Research: "bg-signal/10 text-signal border-signal/30",
  Infrastructure: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Software: "bg-violet-500/10 text-violet-400 border-violet-500/30",
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">(
    "All"
  );
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [previousFocus, setPreviousFocus] = useState<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const filteredProjects = profile.projects.filter((project) =>
    activeCategory === "All" ? true : project.category === activeCategory
  );

  const openModalHandler = (projectId: string) => {
    setPreviousFocus(document.activeElement as HTMLElement);
    setOpenModal(projectId);
    document.body.style.overflow = "hidden";
  };

  const closeModalHandler = useCallback(() => {
    setOpenModal(null);
    document.body.style.overflow = "";
    previousFocus?.focus();
  }, [previousFocus]);

  useEffect(() => {
    if (!openModal) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModalHandler();
        return;
      }

      if (event.key === "Tab") {
        const focusables = modalRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables || focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openModal, closeModalHandler]);

  useEffect(() => {
    if (openModal && modalRef.current) {
      const focusables = modalRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length > 0) {
        (focusables[0] as HTMLElement).focus();
      }
    }
  }, [openModal]);

  const project = openModal
    ? profile.projects.find((p) => p.id === openModal)
    : null;

  return (
    <>
      <section id="projects" className="border-t border-line/60 py-20 sm:py-24 animate-fade-in-up">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 animate-fade-in-up">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Projects
            </h2>

            <div
              role="tablist"
              aria-label="Project category filter"
              className="flex flex-wrap gap-2 animate-fade-in-up"
              style={{ animationDelay: "50ms" }}
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  aria-controls={`projects-panel-${cat.id}`}
                  id={`tab-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                    activeCategory === cat.id
                      ? "bg-signal text-background"
                      : "text-ink-muted hover:text-ink bg-surface border border-line"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div
            id={`projects-panel-${activeCategory}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory}`}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in-up"
            style={{ animationDelay: "100ms" }}
          >
            {filteredProjects.map((proj, index) => (
              <article
                key={proj.id}
                className="group rounded-xl border border-line bg-surface p-5 transition-colors hover:border-signal/40 animate-fade-in-up"
                style={{ animationDelay: `${150 + index * 80}ms` }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      categoryColors[proj.category]
                    }`}
                  >
                    {proj.category}
                  </span>
                </div>

                <h3 className="font-semibold text-ink group-hover:text-signal transition-colors mb-2">
                  {proj.title}
                </h3>

                <p className="text-sm text-ink-muted mb-4 line-clamp-2">
                  {proj.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Tools used">
                  {proj.tools.slice(0, 5).map((tool, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-background border border-line text-ink-muted"
                    >
                      {tool}
                    </span>
                  ))}
                  {proj.tools.length > 5 && (
                    <span className="px-2 py-0.5 text-xs font-mono rounded bg-background border border-line text-ink-faint">
                      +{proj.tools.length - 5} more
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openModalHandler(proj.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-signal hover:text-signal-bright border border-signal/40 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  View details
                  <ChevronDown className="h-4 w-4" />
                </button>
              </article>
            ))}

            {filteredProjects.length === 0 && (
              <div className="col-span-full text-center py-12 text-ink-muted">
                No projects in this category yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={closeModalHandler}
        >
          <div
            ref={modalRef}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl border border-line bg-surface p-6 shadow-xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border mb-2 ${
                    categoryColors[project.category]
                  }`}
                >
                  {project.category}
                </span>
                <h2
                  id="modal-title"
                  className="text-xl font-bold text-ink"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModalHandler}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background border border-line text-ink-muted hover:text-ink hover:bg-surface transition-colors"
                aria-label="Close modal"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-ink-muted">
              <p className="whitespace-pre-line">{project.fullDescription}</p>

              {project.tools.length > 0 && (
                <div>
                  <h3 className="font-semibold text-ink mb-2">Tools & Technologies</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 text-xs font-mono rounded bg-background border border-line text-ink-muted"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-signal hover:text-signal-bright"
                >
                  View Project
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}