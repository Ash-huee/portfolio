import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  return `${MONTHS[Number(month) - 1]} ${Number(day)}, ${year}`;
}

export function About() {
  const education = profile.education[0];

  return (
    <section id="about" className="border-t border-line/60">
      <div className="mx-auto grid max-w-5xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_280px] lg:gap-16 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            About Me
          </h2>
          {profile.bio.map((paragraph, index) => (
            <p
              key={index}
              className="mt-4 leading-relaxed text-ink-muted"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-8 rounded-xl border border-line bg-surface p-6">
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-signal" />
              <div>
                <h3 className="font-semibold text-ink">{education.degree}</h3>
                <p className="mt-1 text-sm text-ink-muted">{education.school}</p>
                <p className="mt-1 font-mono text-xs text-ink-faint">
                  Graduated {formatDate(education.graduationDate)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-faint">
              Languages
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.languages.map((language) => (
                <li
                  key={language.name}
                  className="rounded-full border border-line px-3 py-1 text-sm text-ink-muted"
                >
                  {language.name} · {language.proficiency}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside>
          <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-line">
            <Image
              src="/images/profile.jpg"
              alt="Rigel Kent Mampusti — Network Engineer based in Dasmariñas, Cavite"
              fill
              sizes="(max-width: 1024px) 100vw, 280px"
              priority
              className="object-cover object-[50%_10%] scale-105"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
