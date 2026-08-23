import { SkillGraph } from "@/components/skill-graph";
import { SkillList } from "@/components/skill-list";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line/60 py-20 sm:py-24 animate-fade-in-up">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-in-up">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Skills
          </h2>
          <p className="mt-2 font-mono text-sm text-ink-faint">
            <span className="text-signal">{">"}</span> hover or tap a node to
            trace its connections
          </p>
        </div>

        <div className="mt-10 hidden md:block animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <SkillGraph />
        </div>

        <div className="mt-8 md:hidden animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <SkillList />
        </div>

        <ul className="sr-only">
          {profile.skillCategories.map((category) => (
            <li key={category.id}>
              {category.label}
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    {skill.name}
                    {skill.note ? ` — ${skill.note}` : ""}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
