import { Award } from "lucide-react";
import { profile } from "@/data/profile";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function formatDate(isoDate: string) {
  const [year, month] = isoDate.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

export function Certificates() {
  return (
    <section id="certificates" className="border-t border-line/60 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Certificates
          </h2>
          <span className="shrink-0 font-mono text-xs text-ink-faint">
            {profile.certificates.length} credentials
          </span>
        </div>

        <div className="mt-8 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {profile.certificates.map((cert) => (
            <article
              key={cert.id}
              className="group rounded-xl border border-line bg-surface p-5 transition-colors hover:border-signal/40"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-signal/10 text-signal">
                  <Award className="h-4.5 w-4.5" />
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold leading-snug text-ink">
                    {cert.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-faint">
                    {cert.platform} · {formatDate(cert.issuedAt)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}