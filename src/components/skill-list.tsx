"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { profile } from "@/data/profile";

export function SkillList() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-surface">
      {profile.skillCategories.map((category) => {
        const open = openId === category.id;
        return (
          <div key={category.id}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`skill-panel-${category.id}`}
              onClick={() => setOpenId(open ? null : category.id)}
              className="flex w-full items-center justify-between px-5 py-4 text-left outline-none transition-colors hover:text-signal focus-visible:text-signal"
            >
              <span className="text-sm font-semibold text-ink">
                {category.label}
                <span className="ml-2 font-mono text-xs font-normal text-ink-faint">
                  [{category.skills.length}]
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-ink-faint transition-transform duration-200 motion-reduce:transition-none ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
            {open && (
              <ul id={`skill-panel-${category.id}`} className="space-y-3 px-5 pb-5">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <span className="flex items-center gap-2 text-sm text-ink">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                      {skill.name}
                    </span>
                    {skill.note && (
                      <p className="ml-3.5 mt-1 text-xs leading-relaxed text-ink-faint">
                        {skill.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
